import { createChat } from './createChat';
import { FakeSocket, flushPromises, json, message } from './testServer';

import type { ChatOptions } from './createChat';
import type { RoomStorage } from './roomStorage';
import type { SavedMessage, SavedRoom } from './types';

const memoryStorage = (room?: SavedRoom): RoomStorage & { room?: SavedRoom } => {
  const storage: RoomStorage & { room?: SavedRoom } = {
    room,
    read: () => storage.room,
    write: (value) => {
      storage.room = value;
    },
    forget: ({ token }) => {
      if (storage.room?.token === token) storage.room = undefined;
    },
  };
  return storage;
};

describe('createChat', () => {
  let stored: SavedMessage[];
  let reads: { visitorReadSeq: number; managerReadSeq: number };
  let request: jest.Mock<Promise<Response>, [string, RequestInit?]>;
  let rooms: number;
  const queries = () =>
    request.mock.calls.map(([url]) => url).filter((url) => /messages/.test(url));

  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(Math, 'random').mockReturnValue(1);
    FakeSocket.all = [];
    stored = [];
    reads = { visitorReadSeq: 0, managerReadSeq: 0 };
    rooms = 0;
    request = jest.fn((url: string) => {
      if (url.endsWith('/chat/rooms')) {
        rooms += 1;
        return Promise.resolve(json({ roomId: `r${rooms}`, token: `t${rooms}` }, 201));
      }
      const { searchParams } = new URL(url);
      const after = searchParams.get('after');
      const before = searchParams.get('before');
      const found = after
        ? stored.filter(({ seq }) => seq > Number(after)).slice(0, 30)
        : stored.filter(({ seq }) => !before || seq < Number(before)).slice(-30);
      return Promise.resolve(json({ messages: found, ...reads }));
    });
    Object.assign(globalThis, { WebSocket: FakeSocket, fetch: request });
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  const start = (
    storage = memoryStorage({ roomId: 'r', token: 't' }),
    options?: Partial<ChatOptions>,
  ) => {
    const chat = createChat({
      url: 'https://chat.test/',
      clientId: 'space',
      page: () => '/topics',
      storage,
      ...options,
    });
    return { chat, storage };
  };
  const ready = async () => {
    FakeSocket.last.onopen?.();
    FakeSocket.last.emit({ type: 'ready' });
    await flushPromises();
  };
  const online = async (storage?: RoomStorage) => {
    const { chat } = start(storage as never);
    chat.connect();
    await ready();
    return chat;
  };
  const texts = (chat: ReturnType<typeof createChat>) =>
    chat.getState().messages.map(({ text, status }) => `${text}:${status}`);

  it('말을 건 적이 없으면 서버에 연결하지 않는다', () => {
    start(memoryStorage()).chat.connect();
    expect(FakeSocket.all).toHaveLength(0);
    expect(request).not.toHaveBeenCalled();
  });

  it('첫 글을 보낼 때 방을 만들고, 토큰은 주소가 아니라 첫 메시지로 보낸다', async () => {
    const { chat, storage } = start(memoryStorage());
    chat.send('  안녕하세요 ');
    expect(texts(chat)).toEqual(['안녕하세요:sending']);
    await flushPromises();
    expect(storage.room).toEqual({ roomId: 'r1', token: 't1' });
    expect(FakeSocket.last.url).toBe('wss://chat.test/chat/room/socket');
    await ready();
    expect(FakeSocket.last.frames[0]).toEqual({ type: 'auth', token: 't1' });
    const [frame] = FakeSocket.last.sent();
    expect(frame).toMatchObject({ text: '안녕하세요', page: '/topics' });
    FakeSocket.last.emit({ type: 'sent', message: { ...message(1, 'visitor'), id: frame.id } });
    expect(chat.getState().messages).toHaveLength(1);
    expect(chat.getState().messages[0]).toMatchObject({ seq: 1, status: 'sent' });
  });

  it('로그인한 방문자의 방을 한 번만 계정과 잇고, 실패하면 다음 연결에서 다시 한다', async () => {
    const linkAccount = jest.fn().mockRejectedValueOnce(new Error('끊김')).mockResolvedValue(true);
    const { chat } = start(undefined, { linkAccount });
    chat.connect();
    await ready();
    expect(chat.getState().mail).toBeUndefined();
    const reconnect = async () => {
      FakeSocket.last.onclose?.({ code: 1001 });
      jest.advanceTimersByTime(2_000);
      await ready();
    };
    await reconnect();
    expect(chat.getState().mail).toBe('on');
    await reconnect();
    expect(linkAccount.mock.calls).toEqual([['t'], ['t']]);
  });

  it('메일은 서버가 저장했을 때만 그만 받고, 다시 받을 때는 계정을 새로 잇는다', async () => {
    const linkAccount = jest.fn().mockResolvedValue(true);
    const { chat } = start(undefined, { linkAccount });
    chat.connect();
    await ready();
    request.mockResolvedValueOnce(json({}, 500));
    expect(await chat.setMail('off')).toBe(false);
    expect(chat.getState().mail).toBe('on');

    request.mockResolvedValueOnce(json({}));
    expect(await chat.setMail('off')).toBe(true);
    expect(chat.getState().mail).toBe('off');
    const [url, init] = request.mock.calls.at(-1) ?? [];
    expect(url).toBe('https://chat.test/chat/room/mail');
    expect(init).toMatchObject({ method: 'POST', body: '{"on":false}' });

    request.mockResolvedValueOnce(json({}));
    expect(await chat.setMail('on')).toBe(true);
    expect(chat.getState().mail).toBe('on');
    expect(linkAccount).toHaveBeenCalledTimes(2);
  });

  it('빈 글과 1,000자를 넘는 글은 보내지 않는다', () => {
    const { chat } = start();
    expect(chat.send('   ')).toBe(false);
    expect(chat.send('가'.repeat(1001))).toBe(false);
    expect(chat.getState().messages).toHaveLength(0);
  });

  it('앞 글이 저장됐다는 답을 받은 뒤에 다음 글을 보낸다', async () => {
    const chat = await online();
    chat.send('하나');
    chat.send('둘');
    const socket = FakeSocket.last;
    expect(socket.sent().map(({ text }) => text)).toEqual(['하나']);
    socket.emit({ type: 'sent', message: { ...message(1, 'visitor'), id: socket.sent()[0].id } });
    expect(socket.sent().map(({ text }) => text)).toEqual(['하나', '둘']);
  });

  it('답을 못 받고 끊기면 다시 연결해 같은 번호로 보낸다', async () => {
    const chat = await online();
    chat.send('질문');
    const first = FakeSocket.last;
    jest.advanceTimersByTime(10_000);
    expect(first.closed).toBe(true);
    expect(chat.getState().connection).toBe('waiting');
    jest.advanceTimersByTime(1_000);
    expect(FakeSocket.last).not.toBe(first);
    await ready();
    expect(FakeSocket.last.sent()[0].id).toBe(first.sent()[0].id);
  });

  it('끊긴 동안 온 글을 마지막 순번 다음부터 빠짐없이 받는다', async () => {
    stored = [message(1), message(2)];
    const chat = await online();
    FakeSocket.last.onclose?.({ code: 1001 });
    stored = Array.from({ length: 70 }, (_, index) => message(index + 1));
    jest.advanceTimersByTime(1_000);
    await ready();
    expect(chat.getState().messages.map(({ seq }) => seq)).toEqual(stored.map(({ seq }) => seq));
    expect(queries()[1]).toContain('after=2');
  });

  it('놓친 글을 받지 못했으면 그사이 온 새 글 때문에 건너뛰지 않는다', async () => {
    stored = [message(1)];
    const chat = await online();
    FakeSocket.last.onclose?.({ code: 1006 });
    jest.advanceTimersByTime(1_000);
    request.mockImplementationOnce(() => Promise.resolve(json({}, 500)));
    FakeSocket.last.onopen?.();
    FakeSocket.last.emit({ type: 'ready' });
    FakeSocket.last.emit({ type: 'message', message: message(3) });
    await flushPromises();
    stored = [message(1), message(2), message(3)];
    jest.advanceTimersByTime(2_000);
    await ready();
    expect(chat.getState().messages.map(({ seq }) => seq)).toEqual([1, 2, 3]);
  });

  it('실패할수록 오래 기다리고, 연결되면 처음부터 센다', async () => {
    const chat = await online();
    const waits = [1_000, 2_000, 4_000];
    waits.forEach((wait) => {
      const before = FakeSocket.all.length;
      FakeSocket.last.onclose?.({ code: 1006 });
      jest.advanceTimersByTime(wait - 1);
      expect(FakeSocket.all).toHaveLength(before);
      jest.advanceTimersByTime(1);
      expect(FakeSocket.all).toHaveLength(before + 1);
    });
    await ready();
    expect(chat.getState().connection).toBe('online');
    FakeSocket.last.onclose?.({ code: 1006 });
    const before = FakeSocket.all.length;
    jest.advanceTimersByTime(1_000);
    expect(FakeSocket.all).toHaveLength(before + 1);
  });

  it('탭이 너무 많아 거절되면 30초를 기다린다', async () => {
    await online();
    FakeSocket.last.onclose?.({ code: 4429 });
    jest.advanceTimersByTime(29_999);
    expect(FakeSocket.all).toHaveLength(1);
    jest.advanceTimersByTime(1);
    expect(FakeSocket.all).toHaveLength(2);
  });

  it('방이 지워졌으면 새 방을 만들어 보내던 글을 보낸다', async () => {
    const { chat, storage } = start(memoryStorage({ roomId: 'old', token: 'old' }));
    chat.send('질문');
    await flushPromises();
    FakeSocket.last.emit({ type: 'error', error: 'invalid_token' });
    await flushPromises();
    expect(storage.room?.token).toBe('t1');
    await ready();
    expect(FakeSocket.last.sent()[0].text).toBe('질문');
    expect(rooms).toBe(1);
  });

  it('방금 만든 방도 거절되면 방을 계속 만들지 않고 실패로 알린다', async () => {
    const { chat } = start(memoryStorage());
    chat.send('질문');
    await flushPromises();
    FakeSocket.last.emit({ type: 'error', error: 'invalid_token' });
    await flushPromises();
    expect(rooms).toBe(1);
    expect(texts(chat)).toEqual(['질문:failed']);
  });

  it('토큰이 틀렸다는 말 없이 끊기면 방을 버리지 않는다', async () => {
    const storage = memoryStorage({ roomId: 'r', token: 't' });
    start(storage).chat.connect();
    // 서버의 DB가 느려 인증 시간이 지난 경우에도 4401로 닫힌다
    FakeSocket.last.onclose?.({ code: 4401 });
    expect(storage.room?.token).toBe('t');
    jest.advanceTimersByTime(1_000);
    expect(FakeSocket.all).toHaveLength(2);
  });

  it('너무 빨리 보냈으면 서버가 말한 시간 뒤에 다시 보낸다', async () => {
    const chat = await online();
    chat.send('질문');
    const socket = FakeSocket.last;
    const { id } = socket.sent()[0];
    socket.emit({ type: 'error', id, error: 'too_many_requests', retryAfter: 7 });
    // 쉬는 동안 쓴 글이 앞질러 가지 않는다
    chat.send('다음');
    jest.advanceTimersByTime(6_999);
    expect(socket.sent()).toHaveLength(1);
    jest.advanceTimersByTime(1);
    expect(socket.sent()).toHaveLength(2);
    expect(socket.sent()[1].id).toBe(id);
    expect(texts(chat)).toEqual(['질문:sending', '다음:sending']);
  });

  it('방을 만들지 못하면 실패로 알리고, 다시 보내기를 누르면 보낸다', async () => {
    const { chat } = start(memoryStorage());
    request.mockImplementationOnce(() => Promise.reject(new Error('offline')));
    chat.send('질문');
    await flushPromises();
    expect(texts(chat)).toEqual(['질문:failed']);
    chat.resend(chat.getState().messages[0].id);
    await flushPromises();
    await ready();
    expect(FakeSocket.last.sent()).toHaveLength(1);
  });

  it('차단되면 알리고 더 보내지 않는다', async () => {
    const chat = await online();
    chat.send('질문');
    FakeSocket.last.emit({ type: 'error', id: FakeSocket.last.sent()[0].id, error: 'blocked' });
    expect(chat.getState().blocked).toBe(true);
    expect(chat.send('또')).toBe(false);
  });

  it('안 읽은 답을 세고, 읽으면 서버에 알린다', async () => {
    stored = [message(1, 'visitor'), message(2), message(3)];
    reads.visitorReadSeq = 2;
    const chat = await online();
    expect(chat.getState().unread).toBe(1);
    chat.markRead();
    expect(chat.getState().unread).toBe(0);
    expect(FakeSocket.last.frames.at(-1)).toEqual({ type: 'read', seq: 3 });
    chat.markRead();
    expect(FakeSocket.last.frames.filter(({ type }) => type === 'read')).toHaveLength(1);
  });

  it('위로 올리면 앞의 글을 받고, 더 없으면 그만 묻는다', async () => {
    stored = Array.from({ length: 40 }, (_, index) => message(index + 1));
    const chat = await online();
    expect(chat.getState().messages).toHaveLength(30);
    expect(chat.getState().hasOlder).toBe(true);
    await chat.loadOlder();
    expect(chat.getState().messages).toHaveLength(40);
    expect(chat.getState().hasOlder).toBe(false);
  });

  it('보내는 중에는 끊지 않고, 끊은 뒤에는 다시 연결하지 않는다', async () => {
    const chat = await online();
    chat.send('질문');
    expect(chat.disconnect()).toBe(false);
    const socket = FakeSocket.last;
    socket.emit({ type: 'sent', message: { ...message(1, 'visitor'), id: socket.sent()[0].id } });
    expect(chat.disconnect()).toBe(true);
    jest.advanceTimersByTime(60_000);
    expect(FakeSocket.all).toHaveLength(1);
    chat.connect();
    expect(FakeSocket.all).toHaveLength(2);
  });
});
