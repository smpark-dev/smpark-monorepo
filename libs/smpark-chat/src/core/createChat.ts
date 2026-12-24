import { createConnection } from './connection';
import { createOutbox } from './outbox';
import { ANSWER_TIMEOUT_MS, createRequest, trimSlash } from './request';
import { createRoomStorage } from './roomStorage';
import { createTimeline } from './timeline';

import type { History } from './request';
import type { RoomStorage } from './roomStorage';
import type { ChatState, ReplyMail, SavedRoom, ServerEvent } from './types';

export type ChatOptions = {
  /** 채팅 서버의 주소(예: https://api.example.com) */
  url: string;
  /** 어느 사이트의 채팅인지. 공개되어도 되는 값이다 */
  clientId: string;
  /** 글을 보낼 때 어느 화면을 보고 있었는지 */
  page?: () => string | undefined;
  /** 로그인한 방문자의 번호. 대화를 계정마다 따로 기억한다 */
  account?: string;
  storage?: RoomStorage;
  /** 로그인한 방문자의 방임을 서버에 적는다. 적었으면 true */
  linkAccount?: (roomToken: string) => Promise<boolean>;
};

export type Chat = ReturnType<typeof createChat>;

/**
 * 방문자의 채팅. 화면(React)을 모른다.
 * 첫 글을 보낼 때 방을 만들고, 그 방의 토큰을 기억해 다음에 이어 간다.
 */
export const createChat = ({
  url,
  clientId,
  page = () => window.location.pathname,
  account,
  storage = createRoomStorage(clientId, account),
  linkAccount,
}: ChatOptions) => {
  const base = trimSlash(url);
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
  // 이 화면에서 이미 계정과 이은 방. 다시 연결될 때마다 되풀이하지 않는다
  let linked: SavedRoom | undefined;

  const request = createRequest(base, () => room?.token);
  const timeline = createTimeline(
    async (query) => (await request(`/chat/room/messages${query}`)).json() as Promise<History>,
  );
  const connection = createConnection({
    url: `${base.replace(/^http/, 'ws')}/chat/room/socket`,
    getToken: () => room?.token,
    onReady: catchUp,
    onEvent: receive,
    onStatus: (status) => {
      if (status === 'online') {
        untested = false;
        timeline.markSynced();
      }
      update({ connection: status });
      outbox.flush();
    },
    onDown: () => outbox.reset(),
    onInvalidToken: forgetRoom,
  });
  const outbox = createOutbox<{ page?: string }>({
    isOnline: connection.isOnline,
    transmit: ({ id, text, page: from }) => connection.send({ type: 'send', id, text, page: from }),
    onSilence: connection.retry,
  });

  function update(patch: Partial<ChatState> = {}) {
    const next = { ...state, ...patch };
    state = {
      ...next,
      messages: [...timeline.toMessages(), ...outbox.list()],
      unread: timeline
        .list()
        .filter(({ from, seq }) => from === 'manager' && seq > next.visitorReadSeq).length,
      hasOlder: timeline.hasOlder(),
    };
    listeners.forEach((listener) => listener());
  }

  async function catchUp() {
    const found = await timeline.catchUp();
    if (!found) return;
    outbox.settle(timeline.has);
    update({
      mail: found.mail,
      visitorReadSeq: found.visitorReadSeq,
      managerReadSeq: Math.max(state.managerReadSeq, found.managerReadSeq),
    });
    void link();
  }

  /** 실패해도 대화는 그대로 된다. 다음에 연결할 때 다시 해 본다 */
  async function link() {
    const linking = room;
    if (!linkAccount || !linking || linked === linking) return;
    linked = linking;
    try {
      const isLinked = await linkAccount(linking.token);
      if (isLinked && room === linking) update({ mail: 'on' });
    } catch {
      linked = undefined;
    }
  }

  /** 방이 지워졌거나 토큰이 틀리다. 보내던 글이 있으면 새 방에 보낸다 */
  function forgetRoom() {
    if (room) storage.forget(room);
    room = undefined;
    timeline.clear();
    if (untested) outbox.failAll();
    untested = false;
    update({
      managerReadSeq: 0,
      visitorReadSeq: 0,
      blocked: false,
      mail: undefined,
    });
    if (outbox.isSending()) void deliver();
  }

  function receive(event: ServerEvent) {
    if (event.type === 'message' || event.type === 'sent') {
      timeline.add([event.message]);
      // 아직 놓친 글을 받는 중이면 "여기까지 받았다"고 적지 않는다
      if (connection.isOnline()) timeline.markSynced();
      outbox.settle(timeline.has);
      update();
    } else if (event.type === 'read') {
      const key = event.side === 'manager' ? 'managerReadSeq' : 'visitorReadSeq';
      update({ [key]: Math.max(state[key], event.seq) });
    } else if (event.type === 'error') {
      outbox.refuse(event);
      const blocked = event.error === 'blocked';
      if (blocked) outbox.failAll();
      update({ blocked: state.blocked || blocked });
    }
    outbox.flush();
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
    if (!room) {
      opening ??= openRoom().finally(() => {
        opening = undefined;
      });
      if (!(await opening)) {
        outbox.failAll();
        update();
        return;
      }
    }
    connection.open();
    outbox.flush();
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
      room ??= storage.read();
      connection.open({ now: true });
    },
    /** 보내는 중인 글이 있으면 끊지 않는다(false) */
    disconnect: ({ force = false } = {}) => {
      if (!force && outbox.isSending()) return false;
      connection.close();
      return true;
    },

    send: (text: string) => {
      if (state.blocked || !outbox.add('visitor', text, { page: page() })) return false;
      update();
      void deliver();
      return true;
    },
    resend: (id: string) => {
      if (state.blocked) return;
      outbox.resend(id);
      update();
      void deliver();
    },

    markRead: () => {
      if (state.unread === 0 || !connection.isOnline()) return;
      const seq = timeline.latest();
      connection.send({ type: 'read', seq });
      update({ visitorReadSeq: seq });
    },
    /** 답이 왔다는 메일을 그만 받거나 다시 받는다. 되었으면 true */
    setMail: async (mail: ReplyMail) => {
      const saving = room;
      const isOn = mail === 'on';
      try {
        await request('/chat/room/mail', { on: isOn });
      } catch {
        return false;
      }
      // 기다리는 사이에 방이 바뀌었으면 옛 방에 저장된 것이다
      if (room !== saving) return false;
      update({ mail: isOn ? undefined : 'off' });
      if (!isOn) return true;
      // 그만 받을 때 서버가 계정을 지웠으므로 다시 잇는다
      linked = undefined;
      await link();
      return state.mail === 'on';
    },
    loadOlder: async () => {
      if (room && state.hasOlder && (await timeline.loadOlder())) update();
    },
  };
};
