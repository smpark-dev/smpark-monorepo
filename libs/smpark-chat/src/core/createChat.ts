import { createRoomStorage } from './roomStorage';

import type { RoomStorage } from './roomStorage';
import type { ChatMessage, ChatState, SavedMessage, SavedRoom } from './types';

export const MAX_TEXT_LENGTH = 1_000;
// 연결하거나 보낸 뒤 이만큼 답이 없으면 끊긴 것으로 본다(브라우저는 죽은 연결을 바로 알려 주지 않는다)
const ANSWER_TIMEOUT_MS = 10_000;
const RETRY_BASE_MS = 1_000;
const RETRY_MAX_MS = 30_000;
// 서버가 정한 닫힘 번호: 한 방에 연결이 너무 많다(탭을 여러 개 열었다)
const TOO_MANY_SOCKETS = 4429;

type ServerEvent =
  | { type: 'ready' }
  | { type: 'message' | 'sent'; roomId: string; message: SavedMessage }
  | { type: 'read'; roomId: string; side: 'visitor' | 'manager'; seq: number }
  | { type: 'error'; id?: string; error: string; retryAfter?: number };

type History = { messages: SavedMessage[]; visitorReadSeq: number; managerReadSeq: number };
type Outgoing = ChatMessage & { page?: string };

export type ChatOptions = {
  /** 채팅 서버의 주소(예: https://api.example.com) */
  url: string;
  /** 어느 사이트의 채팅인지. 공개되어도 되는 값이다 */
  clientId: string;
  /** 글을 보낼 때 어느 화면을 보고 있었는지 */
  page?: () => string | undefined;
  storage?: RoomStorage;
};

export type Chat = ReturnType<typeof createChat>;

class InvalidToken extends Error {}

/**
 * 채팅의 핵심. 화면(React)을 모른다.
 * 연결하고, 끊기면 다시 연결하고, 놓친 글을 받고, 내 글을 차례대로 한 번씩만 보낸다.
 */
export const createChat = ({
  url,
  clientId,
  page = () => window.location.pathname,
  storage = createRoomStorage(clientId),
}: ChatOptions) => {
  const base = url.replace(/\/+$/, '');
  const socketUrl = `${base.replace(/^http/, 'ws')}/chat/room/socket`;

  const saved = new Map<string, SavedMessage>();
  // 아직 저장됐다는 답을 못 받은 내 글. 앞에서부터 하나씩 보낸다
  let outbox: Outgoing[] = [];
  let state: ChatState = {
    connection: 'idle',
    messages: [],
    managerReadSeq: 0,
    visitorReadSeq: 0,
    unread: 0,
    hasOlder: false,
    blocked: false,
  };
  const listeners = new Set<() => void>();

  let room: SavedRoom | undefined;
  // 방금 만든 방이 한 번도 연결되지 않았는지. 거절당할 때마다 방을 새로 만드는 일을 막는다
  let untested = false;
  let opening: Promise<boolean> | undefined;
  let wanted = false;
  let socket: WebSocket | undefined;
  let answerTimer: ReturnType<typeof setTimeout> | undefined;
  let retryTimer: ReturnType<typeof setTimeout> | undefined;
  let attempt = 0;
  // 여기까지는 빠짐없이 받았다. 다시 연결하면 이 다음부터 묻는다
  let syncedSeq: number | undefined;
  let noOlder = false;
  let loadingOlder = false;
  // 답을 기다리는 내 글. 하나씩 보내야 순서가 바뀌지 않는다
  let inFlight: string | undefined;
  let pauseTimer: ReturnType<typeof setTimeout> | undefined;

  const update = (patch: Partial<ChatState> = {}) => {
    const next = { ...state, ...patch };
    const received = [...saved.values()].sort((a, b) => a.seq - b.seq);
    state = {
      ...next,
      messages: [
        ...received.map((message): ChatMessage => ({ ...message, status: 'sent' })),
        ...outbox,
      ],
      unread: received.filter(({ from, seq }) => from === 'manager' && seq > next.visitorReadSeq)
        .length,
      hasOlder: !noOlder && received.length > 0 && received[0].seq > 1,
    };
    listeners.forEach((listener) => listener());
  };

  const add = (messages: SavedMessage[]) => {
    messages.forEach((message) => saved.set(message.id, message));
    outbox = outbox.filter(({ id }) => !saved.has(id));
  };
  const latestSeq = () => Math.max(0, ...[...saved.values()].map(({ seq }) => seq));

  const failAll = () => {
    outbox = outbox.map((message) => ({ ...message, status: 'failed' }));
  };

  const history = async (token: string, query = ''): Promise<History> => {
    const response = await fetch(`${base}/chat/room/messages${query}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(ANSWER_TIMEOUT_MS),
    });
    if (response.status === 401) throw new InvalidToken();
    if (!response.ok) throw new Error(`history ${response.status}`);
    return (await response.json()) as History;
  };

  const stopSocket = () => {
    clearTimeout(answerTimer);
    clearTimeout(pauseTimer);
    pauseTimer = undefined;
    inFlight = undefined;
    const closing = socket;
    socket = undefined;
    closing?.close();
  };

  const retryLater = (code?: number) => {
    if (!wanted) return update({ connection: 'idle' });
    const ceiling =
      code === TOO_MANY_SOCKETS
        ? RETRY_MAX_MS
        : Math.min(RETRY_MAX_MS, RETRY_BASE_MS * 2 ** attempt);
    attempt += 1;
    clearTimeout(retryTimer);
    // 서버가 다시 켜질 때 모두가 같은 순간에 몰려오지 않게 저마다 다르게 기다린다
    retryTimer = setTimeout(open, ceiling / 2 + (Math.random() * ceiling) / 2);
    return update({ connection: 'waiting' });
  };

  /** 방이 지워졌거나 토큰이 틀리다. 보내던 글이 있으면 새 방에 보낸다 */
  const forgetRoom = () => {
    stopSocket();
    clearTimeout(retryTimer);
    if (room) storage.forget(room);
    room = undefined;
    saved.clear();
    syncedSeq = undefined;
    noOlder = false;
    if (untested) failAll();
    untested = false;
    update({ connection: 'idle', managerReadSeq: 0, visitorReadSeq: 0, blocked: false });
    if (outbox.some(({ status }) => status === 'sending')) void deliver();
  };

  const flush = () => {
    if (state.connection !== 'online' || inFlight || pauseTimer) return;
    const next = outbox.find(({ status }) => status === 'sending');
    if (!next) return;
    inFlight = next.id;
    socket?.send(JSON.stringify({ type: 'send', id: next.id, text: next.text, page: next.page }));
    // 답이 없으면 다시 연결해 같은 번호로 또 보낸다. 서버가 같은 번호를 한 번만 저장한다
    answerTimer = setTimeout(() => {
      stopSocket();
      retryLater();
    }, ANSWER_TIMEOUT_MS);
  };

  const answered = (id: string | undefined) => {
    if (!id || id !== inFlight) return;
    clearTimeout(answerTimer);
    inFlight = undefined;
  };

  /** 연결이 준비된 뒤에 묻는다. 먼저 묻고 연결하면 그 사이에 온 글이 빠진다 */
  const sync = async (current: WebSocket, token: string) => {
    try {
      let found: History;
      do {
        found = await history(token, syncedSeq === undefined ? '' : `?after=${syncedSeq}`);
        if (socket !== current) return;
        add(found.messages);
        const first = syncedSeq === undefined;
        syncedSeq = found.messages.at(-1)?.seq ?? syncedSeq ?? 0;
        // 처음에는 최근 것만 받는다. 앞의 것은 위로 올릴 때 받는다
        if (first) break;
      } while (found.messages.length > 0);
      clearTimeout(answerTimer);
      attempt = 0;
      untested = false;
      // 받는 동안 온 새 글까지 이어졌다
      syncedSeq = latestSeq();
      update({
        connection: 'online',
        visitorReadSeq: found.visitorReadSeq,
        managerReadSeq: Math.max(state.managerReadSeq, found.managerReadSeq),
      });
      flush();
    } catch (error) {
      if (socket !== current) return;
      if (error instanceof InvalidToken) {
        forgetRoom();
        return;
      }
      stopSocket();
      retryLater();
    }
  };

  const receiveError = ({ id, error, retryAfter }: Extract<ServerEvent, { type: 'error' }>) => {
    if (error === 'invalid_token') {
      forgetRoom();
      return;
    }
    answered(id);
    if (error === 'too_many_requests' && retryAfter) {
      pauseTimer = setTimeout(() => {
        pauseTimer = undefined;
        flush();
      }, retryAfter * 1000);
      return;
    }
    if (error === 'blocked') failAll();
    else {
      outbox = outbox.map((message) =>
        message.id === id ? { ...message, status: 'failed' } : message,
      );
    }
    update({ blocked: state.blocked || error === 'blocked' });
    flush();
  };

  const receive = (event: ServerEvent) => {
    switch (event.type) {
      case 'message':
      case 'sent':
        answered(event.message.id);
        add([event.message]);
        // 아직 놓친 글을 받는 중이면 "여기까지 받았다"고 적지 않는다
        if (state.connection === 'online') syncedSeq = latestSeq();
        update();
        flush();
        break;
      case 'read':
        if (event.side === 'manager') {
          update({ managerReadSeq: Math.max(state.managerReadSeq, event.seq) });
        } else {
          update({ visitorReadSeq: Math.max(state.visitorReadSeq, event.seq) });
        }
        break;
      case 'error':
        receiveError(event);
        break;
      default:
    }
  };

  function open() {
    clearTimeout(retryTimer);
    if (!wanted || !room || socket) return;
    const { token } = room;
    const current = new WebSocket(socketUrl);
    socket = current;
    update({ connection: 'connecting' });
    answerTimer = setTimeout(() => {
      stopSocket();
      retryLater();
    }, ANSWER_TIMEOUT_MS);

    // 토큰은 주소가 아니라 첫 메시지로 보낸다. 주소는 서버 기록에 남는다
    current.onopen = () => current.send(JSON.stringify({ type: 'auth', token }));
    current.onmessage = ({ data }: MessageEvent<string>) => {
      if (socket !== current) return;
      const event = JSON.parse(data) as ServerEvent;
      if (event.type === 'ready') void sync(current, token);
      else receive(event);
    };
    current.onclose = ({ code }) => {
      if (socket !== current) return;
      stopSocket();
      retryLater(code);
    };
  }

  const openRoom = async (): Promise<boolean> => {
    // 다른 탭이 이미 만들었으면 그 방을 함께 쓴다
    room = storage.read();
    if (room) return true;
    try {
      const response = await fetch(`${base}/chat/rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId, page: page() }),
        signal: AbortSignal.timeout(ANSWER_TIMEOUT_MS),
      });
      if (!response.ok) return false;
      room = (await response.json()) as SavedRoom;
      untested = true;
      storage.write(room);
      return true;
    } catch {
      return false;
    }
  };

  async function deliver() {
    wanted = true;
    if (!room) {
      opening ??= openRoom().finally(() => {
        opening = undefined;
      });
      if (!(await opening)) {
        failAll();
        update();
        return;
      }
    }
    if (state.connection === 'online') flush();
    else open();
  }

  return {
    getState: () => state,
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },

    /** 이어 볼 대화가 있으면 연결한다. 기다리는 중이었으면 바로 다시 해 본다 */
    connect: () => {
      wanted = true;
      room ??= storage.read();
      attempt = 0;
      open();
    },
    /** 보내는 중인 글이 있으면 끊지 않는다(false) */
    disconnect: ({ force = false } = {}) => {
      if (!force && outbox.some(({ status }) => status === 'sending')) return false;
      wanted = false;
      clearTimeout(retryTimer);
      stopSocket();
      update({ connection: 'idle' });
      return true;
    },

    send: (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || trimmed.length > MAX_TEXT_LENGTH || state.blocked) return false;
      outbox = [
        ...outbox,
        {
          id: crypto.randomUUID(),
          from: 'visitor',
          text: trimmed,
          sentAt: new Date().toISOString(),
          status: 'sending',
          page: page(),
        },
      ];
      update();
      void deliver();
      return true;
    },
    resend: (id: string) => {
      if (state.blocked) return;
      outbox = outbox.map((message) =>
        message.id === id ? { ...message, status: 'sending' } : message,
      );
      update();
      void deliver();
    },

    markRead: () => {
      const seq = latestSeq();
      if (state.unread === 0 || state.connection !== 'online') return;
      socket?.send(JSON.stringify({ type: 'read', seq }));
      update({ visitorReadSeq: seq });
    },

    loadOlder: async () => {
      if (!room || !state.hasOlder || loadingOlder) return;
      loadingOlder = true;
      const asked = room;
      try {
        const { messages } = await history(asked.token, `?before=${state.messages[0]?.seq ?? 0}`);
        if (room !== asked) return;
        noOlder = messages.length === 0;
        add(messages);
        update();
      } catch {
        // 다시 위로 올리면 또 묻는다
      } finally {
        loadingOlder = false;
      }
    },
  };
};
