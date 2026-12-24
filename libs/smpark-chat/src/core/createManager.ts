import { createConnection } from './connection';
import { createOutbox } from './outbox';
import { createRequest, RequestError, trimSlash } from './request';
import { createTimeline } from './timeline';

import type { History } from './request';
import type { ManagedRoom, ManagerState, SavedMessage, ServerEvent } from './types';

// 토큰을 받지 못했거나, 방금 받은 토큰도 거절당했을 때 쉬는 시간
const TOKEN_RETRY_MS = 15_000;

export type ManagerOptions = {
  /** 채팅 서버의 주소 */
  url: string;
  /** 관리자 토큰을 새로 받는다. 관리자가 아니면 undefined. rejected는 서버가 받아 주지 않은 토큰 */
  getToken: (rejected?: string) => Promise<string | undefined>;
};

export type Manager = ReturnType<typeof createManager>;

/** 답해야 하는 방인지: 마지막 말이 방문자의 것이고, 끝냈다고 표시하지 않았다 */
export const needsReply = ({ blocked, lastFrom, lastSeq, doneSeq }: ManagedRoom) =>
  !blocked && lastFrom === 'visitor' && lastSeq > doneSeq;

/**
 * 답하는 사람의 채팅. 화면을 모른다.
 * 사이트의 모든 방 소식을 웹소켓 하나로 듣고, 열어 둔 방 하나의 대화만 받아 둔다.
 */
export const createManager = ({ url, getToken }: ManagerOptions) => {
  const base = trimSlash(url);
  const rooms = new Map<string, ManagedRoom>();
  let state: ManagerState = { connection: 'idle', loaded: false, denied: false, rooms: [] };
  const listeners = new Set<() => void>();

  let token: string | undefined;
  let rejected: string | undefined;
  // 방금 받은 토큰이 한 번도 통하지 않았는지. 거절될 때마다 새로 받기를 끝없이 되풀이하지 않는다
  let untested = false;
  let wanted = false;
  let authorizing = false;
  let tokenTimer: ReturnType<typeof setTimeout> | undefined;

  let opened: string | undefined;
  let status: 'loading' | 'ready' | 'missing' = 'loading';
  let refreshing: Promise<void> | undefined;
  let staleRooms = false;

  const request = createRequest(base, () => token);
  const roomPath = (id: string) => `/chat/manage/rooms/${encodeURIComponent(id)}`;
  const timeline = createTimeline(
    async (query) =>
      (await request(`${roomPath(opened ?? '')}/messages${query}`)).json() as Promise<History>,
  );
  const connection = createConnection({
    url: `${base.replace(/^http/, 'ws')}/chat/manage/socket`,
    getToken: () => token,
    onReady: catchUp,
    onEvent: receive,
    onStatus: (next) => {
      if (next === 'online') {
        untested = false;
        timeline.markSynced();
      }
      update({ connection: next });
      outbox.flush();
    },
    onDown: () => outbox.reset(),
    // 기한이 끝났다. 새로 받아 이어 간다
    onInvalidToken: () => {
      rejected = token;
      token = undefined;
      if (untested) authorizeLater();
      else void authorize();
    },
  });
  const outbox = createOutbox<{ roomId: string }>({
    isOnline: connection.isOnline,
    transmit: ({ id, text, roomId }) => connection.send({ type: 'send', roomId, id, text }),
    onSilence: connection.retry,
  });

  function update(patch: Partial<ManagerState> = {}) {
    state = {
      ...state,
      ...patch,
      rooms: [...rooms.values()].sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt)),
      thread: opened
        ? {
            roomId: opened,
            status,
            messages: [
              ...timeline.toMessages(),
              ...outbox.list().filter(({ roomId }) => roomId === opened),
            ],
            hasOlder: timeline.hasOlder(),
          }
        : undefined,
    };
    listeners.forEach((listener) => listener());
  }

  function authorizeLater() {
    clearTimeout(tokenTimer);
    tokenTimer = setTimeout(authorize, TOKEN_RETRY_MS);
    update({ connection: 'waiting' });
  }
  async function authorize() {
    clearTimeout(tokenTimer);
    if (!wanted || authorizing) return;
    authorizing = true;
    try {
      token = await getToken(rejected);
      untested = true;
      if (!token) update({ denied: true, connection: 'idle' });
      else if (wanted) connection.open({ now: true });
    } catch {
      if (wanted) authorizeLater();
    } finally {
      authorizing = false;
    }
  }

  /** 받은 목록이 그사이 온 소식보다 오래된 것일 수 있다. 앞선 쪽을 남긴다 */
  const newer = (found: ManagedRoom): ManagedRoom => {
    const known = rooms.get(found.id);
    if (!known) return found;
    const base = known.lastSeq > found.lastSeq ? { ...known, blocked: found.blocked } : found;
    const login = found.login ?? known.login;
    const readAhead = known.managerReadSeq > found.managerReadSeq;
    return {
      ...base,
      ...(login && { login }),
      unread: readAhead ? known.unread : base.unread,
      managerReadSeq: Math.max(known.managerReadSeq, found.managerReadSeq),
      visitorReadSeq: Math.max(known.visitorReadSeq, found.visitorReadSeq),
      doneSeq: Math.max(known.doneSeq, found.doneSeq),
    };
  };
  const loadRooms = async () => {
    const found = (await (await request('/chat/manage/rooms')).json()) as { rooms: ManagedRoom[] };
    const next = found.rooms.map(newer);
    rooms.clear();
    next.forEach((room) => rooms.set(room.id, room));
    update({ loaded: true });
  };
  /** 묻는 동안 또 바뀌면 끝난 뒤에 한 번만 더 묻는다 */
  const refreshRooms = () => {
    staleRooms = true;
    refreshing ??= (async () => {
      try {
        while (staleRooms) {
          staleRooms = false;
          await loadRooms();
        }
      } catch (error) {
        connection.fail(error);
      } finally {
        refreshing = undefined;
      }
    })();
  };

  const loadThread = async () => {
    if (!opened) return;
    try {
      if (!(await timeline.catchUp())) return;
      status = 'ready';
      outbox.settle(timeline.has);
    } catch (error) {
      // 90일이 지나 지워진 방. 다시 물어도 없다
      if (!(error instanceof RequestError) || error.status !== 404) throw error;
      status = 'missing';
    }
    update();
  };
  async function catchUp() {
    await loadRooms();
    // 받는 동안 다른 방을 열었으면 그 방도 받는다
    do await loadThread();
    while (opened && status === 'loading');
  }

  const patchRoom = (id: string, patch: (room: ManagedRoom) => Partial<ManagedRoom>) => {
    const room = rooms.get(id);
    if (room) rooms.set(id, { ...room, ...patch(room) });
  };
  const applyMessage = (roomId: string, message: SavedMessage) => {
    patchRoom(roomId, (room) =>
      message.seq <= room.lastSeq
        ? {}
        : {
            lastSeq: message.seq,
            lastText: message.text,
            lastFrom: message.from,
            lastMessageAt: message.sentAt,
            unread: room.unread + (message.from === 'visitor' ? 1 : 0),
          },
    );
    if (roomId === opened) {
      timeline.add([message]);
      if (connection.isOnline() && status === 'ready') timeline.markSynced();
    }
    outbox.settle((id) => id === message.id);
  };

  function receive(event: ServerEvent) {
    if (event.type === 'message' || event.type === 'sent') {
      applyMessage(event.roomId, event.message);
      // 새로 생긴 방과, 방문자가 보던 화면은 목록에만 있다
      if (event.message.from === 'visitor') refreshRooms();
    } else if (event.type === 'read') {
      patchRoom(event.roomId, (room) => {
        if (event.side === 'visitor') {
          return { visitorReadSeq: Math.max(room.visitorReadSeq, event.seq) };
        }
        return {
          managerReadSeq: Math.max(room.managerReadSeq, event.seq),
          unread: event.seq >= room.lastSeq ? 0 : room.unread,
        };
      });
    } else if (event.type === 'login') {
      patchRoom(event.roomId, () => ({ login: event.login }));
    } else if (event.type === 'error') {
      outbox.refuse(event);
    }
    update();
    outbox.flush();
  }

  /** 바꾸고, 됐는지 돌려준다 */
  const change = async (id: string, path: string, body: object, patch: Partial<ManagedRoom>) => {
    try {
      await request(`${roomPath(id)}${path}`, body);
      patchRoom(id, () => patch);
      update();
      return true;
    } catch {
      return false;
    }
  };

  return {
    getState: () => state,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },

    connect: () => {
      wanted = true;
      if (token) connection.open({ now: true });
      else if (!state.denied) void authorize();
    },
    /** 보내는 중인 글이 있으면 끊지 않는다(false) */
    disconnect: ({ force = false } = {}) => {
      if (!force && outbox.isSending()) return false;
      wanted = false;
      clearTimeout(tokenTimer);
      connection.close();
      return true;
    },

    /** 방을 연다. 없으면 닫는다 */
    open: (roomId?: string) => {
      if (roomId === opened) return;
      opened = roomId;
      status = 'loading';
      timeline.clear();
      update();
      // 연결하는 중이면 catchUp이 받는다
      if (connection.isOnline()) loadThread().catch(connection.fail);
    },
    send: (text: string) => {
      if (!opened || !outbox.add('manager', text, { roomId: opened })) return false;
      update();
      outbox.flush();
      return true;
    },
    resend: (id: string) => {
      outbox.resend(id);
      update();
      outbox.flush();
    },
    markRead: () => {
      const room = opened && rooms.get(opened);
      if (!room || room.unread === 0 || status !== 'ready' || !connection.isOnline()) return;
      const seq = timeline.latest();
      // 이미 알린 자리다. 더 새 글은 받은 뒤에 알린다
      if (seq <= room.managerReadSeq) return;
      connection.send({ type: 'read', roomId: room.id, seq });
      patchRoom(room.id, () => ({
        managerReadSeq: seq,
        unread: seq >= room.lastSeq ? 0 : room.unread,
      }));
      update();
    },
    loadOlder: async () => {
      if (state.thread?.hasOlder && (await timeline.loadOlder())) update();
    },

    /** 답하지 않고 끝낸다. 방문자가 다시 말하면 "답할 것"으로 돌아온다 */
    finish: async (roomId: string) => {
      const doneSeq = rooms.get(roomId)?.lastSeq;
      return doneSeq !== undefined && change(roomId, '/done', { seq: doneSeq }, { doneSeq });
    },
    setBlocked: (roomId: string, blocked: boolean) =>
      change(roomId, '/block', { blocked }, { blocked }),
  };
};
