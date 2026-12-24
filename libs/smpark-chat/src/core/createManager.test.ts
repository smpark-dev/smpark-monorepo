import { createManager, needsReply } from './createManager';
import { FakeSocket, flushPromises, json, message } from './testServer';

import type { ManagedRoom, SavedMessage } from './types';

const room = (id: string, patch: Partial<ManagedRoom> = {}): ManagedRoom => ({
  id,
  number: 1234,
  blocked: false,
  lastMessageAt: '2026-01-01T00:00:00.000Z',
  lastText: '글 1',
  lastFrom: 'visitor',
  lastSeq: 1,
  page: '/topics',
  visitorReadSeq: 0,
  managerReadSeq: 0,
  doneSeq: 0,
  unread: 1,
  ...patch,
});

describe('createManager', () => {
  let rooms: ManagedRoom[];
  let stored: Record<string, SavedMessage[]>;
  let request: jest.Mock<Promise<Response>, [string, RequestInit?]>;
  let getToken: jest.Mock<Promise<string | undefined>, [string?]>;
  let manager: ReturnType<typeof createManager>;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(Math, 'random').mockReturnValue(1);
    FakeSocket.all = [];
    rooms = [room('a'), room('b', { lastMessageAt: '2026-01-02T00:00:00.000Z' })];
    stored = { a: [message(1, 'visitor')], b: [message(1, 'visitor')] };
    request = jest.fn((url: string, init) => {
      const { pathname, searchParams } = new URL(url);
      if (init?.method === 'POST') return Promise.resolve(json(undefined, 204));
      if (pathname === '/chat/manage/rooms') return Promise.resolve(json({ rooms: [...rooms] }));
      const found = stored[pathname.split('/')[4]];
      if (!found) return Promise.resolve(json({}, 404));
      const after = Number(searchParams.get('after') ?? 0);
      return Promise.resolve(
        json({
          messages: found.filter(({ seq }) => seq > after),
          visitorReadSeq: 0,
          managerReadSeq: 0,
        }),
      );
    });
    let issued = 0;
    getToken = jest.fn(() => {
      issued += 1;
      return Promise.resolve(`t${issued}`);
    });
    Object.assign(globalThis, { WebSocket: FakeSocket, fetch: request });
    manager = createManager({ url: 'https://chat.test', getToken });
  });
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  const ready = async () => {
    FakeSocket.last.onopen?.();
    FakeSocket.last.emit({ type: 'ready' });
    await flushPromises();
  };
  const online = async () => {
    manager.connect();
    await flushPromises();
    await ready();
  };
  const roomOf = (id: string) => manager.getState().rooms.find((found) => found.id === id);
  const threadTexts = () => manager.getState().thread?.messages.map(({ text }) => text);

  it('토큰을 받아 연결하고, 최근에 말한 순서로 보여 준다', async () => {
    await online();
    expect(FakeSocket.last.url).toBe('wss://chat.test/chat/manage/socket');
    expect(FakeSocket.last.frames[0]).toEqual({ type: 'auth', token: 't1' });
    expect(manager.getState()).toMatchObject({ connection: 'online', loaded: true });
    expect(manager.getState().rooms.map(({ id }) => id)).toEqual(['b', 'a']);
  });

  it('받아 주지 않은 토큰을 알려 주어, 로그인 화면이 같은 것을 또 주지 않게 한다', async () => {
    await online();
    getToken.mockResolvedValue(undefined);
    FakeSocket.last.emit({ type: 'error', error: 'invalid_token' });
    await flushPromises();
    expect(getToken).toHaveBeenLastCalledWith('t1');
    expect(manager.getState().denied).toBe(true);
  });

  it('관리자가 아니면 연결하지 않고, 다시 묻지도 않는다', async () => {
    getToken.mockResolvedValue(undefined);
    manager.connect();
    await flushPromises();
    manager.connect();
    await flushPromises();
    expect(manager.getState().denied).toBe(true);
    expect(getToken).toHaveBeenCalledTimes(1);
    expect(FakeSocket.all).toHaveLength(0);
  });

  it('한 시간이 지나 토큰이 거절되면 새로 받아 이어 간다', async () => {
    await online();
    FakeSocket.last.emit({ type: 'error', error: 'invalid_token' });
    await flushPromises();
    await ready();
    expect(FakeSocket.last.frames[0]).toEqual({ type: 'auth', token: 't2' });
    expect(manager.getState().connection).toBe('online');
  });

  it('방금 받은 토큰도 거절되면 곧바로 되풀이하지 않고 쉰다', async () => {
    manager.connect();
    await flushPromises();
    FakeSocket.last.emit({ type: 'error', error: 'invalid_token' });
    await flushPromises();
    expect(getToken).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(15_000);
    await flushPromises();
    expect(getToken).toHaveBeenCalledTimes(2);
  });

  it('토큰을 받지 못하면 잠시 뒤에 다시 받는다', async () => {
    getToken.mockRejectedValueOnce(new Error('offline'));
    manager.connect();
    await flushPromises();
    expect(manager.getState()).toMatchObject({ connection: 'waiting', denied: false });
    jest.advanceTimersByTime(15_000);
    await flushPromises();
    expect(FakeSocket.all).toHaveLength(1);
  });

  it('새 글이 오면 그 방이 위로 가고 안 읽은 수가 는다. 처음 온 방도 나타난다', async () => {
    await online();
    const later = { ...message(2, 'visitor'), sentAt: '2026-01-03T00:00:00.000Z' };
    rooms = [
      room('new', { lastMessageAt: '2026-01-04T00:00:00.000Z' }),
      room('a', { lastSeq: 2, lastText: '글 2', lastMessageAt: later.sentAt, unread: 2 }),
      room('b', { lastMessageAt: '2026-01-02T00:00:00.000Z' }),
    ];
    FakeSocket.last.emit({ type: 'message', roomId: 'a', message: later });
    expect(manager.getState().rooms[0]).toMatchObject({ id: 'a', lastText: '글 2', unread: 2 });
    await flushPromises();
    expect(manager.getState().rooms.map(({ id }) => id)).toEqual(['new', 'a', 'b']);
  });

  it('늦게 온 옛 목록이 그사이의 새 글을 되돌리지 않는다', async () => {
    await online();
    // 목록은 아직 1번까지만 안다
    FakeSocket.last.emit({ type: 'message', roomId: 'a', message: message(2, 'visitor') });
    await flushPromises();
    expect(roomOf('a')).toMatchObject({ lastSeq: 2, lastText: '글 2', unread: 2 });
  });

  it('열어 둔 방의 글만 대화에 넣고, 방을 바꾸면 섞이지 않는다', async () => {
    await online();
    manager.open('a');
    expect(manager.getState().thread?.status).toBe('loading');
    // a의 대화가 오기 전에 b로 바꾼다
    stored.b = [{ ...message(1, 'visitor'), id: 'b1', text: 'b의 글' }];
    manager.open('b');
    await flushPromises();
    expect(threadTexts()).toEqual(['b의 글']);
    FakeSocket.last.emit({ type: 'message', roomId: 'a', message: message(2, 'visitor') });
    expect(threadTexts()).toEqual(['b의 글']);
  });

  it('연결하는 동안 방을 바꾸면 나중에 연 방을 받는다', async () => {
    manager.open('a');
    manager.connect();
    await flushPromises();
    FakeSocket.last.onopen?.();
    FakeSocket.last.emit({ type: 'ready' });
    stored.b = [{ ...message(1, 'visitor'), id: 'b1', text: 'b의 글' }];
    // a의 대화를 묻고 답을 기다리는 사이에 b로 바꾼다
    while (!request.mock.calls.some(([url]) => url.includes('/a/messages')))
      await Promise.resolve();
    manager.open('b');
    await flushPromises();
    expect(manager.getState()).toMatchObject({ connection: 'online', thread: { status: 'ready' } });
    expect(threadTexts()).toEqual(['b의 글']);
  });

  it('끊긴 동안 온 글을 이어 받는다', async () => {
    await online();
    manager.open('a');
    await flushPromises();
    FakeSocket.last.onclose?.({ code: 1001 });
    stored.a.push(message(2, 'visitor'), message(3, 'visitor'));
    jest.advanceTimersByTime(1_000);
    await ready();
    expect(threadTexts()).toEqual(['글 1', '글 2', '글 3']);
  });

  it('지워진 방은 없다고 알리고, 연결은 그대로다', async () => {
    await online();
    manager.open('gone');
    await flushPromises();
    expect(manager.getState()).toMatchObject({
      connection: 'online',
      thread: { status: 'missing' },
    });
  });

  it('답은 연 방으로 가고, 다른 방으로 옮겨도 마저 보낸다', async () => {
    await online();
    manager.open('a');
    await flushPromises();
    manager.send('첫째');
    manager.send('둘째');
    manager.open('b');
    await flushPromises();
    expect(threadTexts()).toEqual(['글 1']);
    const socket = FakeSocket.last;
    const [first] = socket.sent();
    expect(first).toMatchObject({ roomId: 'a', text: '첫째' });
    const saved = { ...message(2, 'manager'), id: String(first.id), text: '첫째' };
    socket.emit({ type: 'sent', roomId: 'a', message: saved });
    expect(socket.sent()[1]).toMatchObject({ roomId: 'a', text: '둘째' });
    expect(roomOf('a')).toMatchObject({ lastText: '첫째', lastFrom: 'manager' });
  });

  it('본 것만 읽었다고 알린다', async () => {
    await online();
    manager.open('a');
    manager.markRead();
    expect(FakeSocket.last.frames.some(({ type }) => type === 'read')).toBe(false);
    await flushPromises();
    manager.markRead();
    expect(FakeSocket.last.frames.at(-1)).toEqual({ type: 'read', roomId: 'a', seq: 1 });
    expect(roomOf('a')?.unread).toBe(0);
    expect(roomOf('b')?.unread).toBe(1);
  });

  it('목록이 대화보다 앞서면, 이미 읽은 자리를 되풀이해 알리지 않는다', async () => {
    await online();
    manager.open('a');
    await flushPromises();
    // 목록에는 2번 글까지 있지만 대화에는 아직 1번까지만 왔다
    rooms = [room('a', { lastSeq: 2, unread: 2 }), room('b')];
    FakeSocket.last.emit({ type: 'message', roomId: 'b', message: message(2, 'visitor') });
    await flushPromises();
    manager.subscribe(() => manager.markRead());
    manager.markRead();
    expect(FakeSocket.last.frames.filter(({ type }) => type === 'read')).toEqual([
      { type: 'read', roomId: 'a', seq: 1 },
    ]);
  });

  it('끝내면 답할 것에서 빠지고, 방문자가 다시 말하면 돌아온다', async () => {
    await online();
    const waiting = () =>
      manager
        .getState()
        .rooms.filter(needsReply)
        .map(({ id }) => id);
    expect(waiting()).toEqual(['b', 'a']);
    expect(await manager.finish('a')).toBe(true);
    expect(request.mock.calls.at(-1)?.[1]?.body).toBe('{"seq":1}');
    expect(waiting()).toEqual(['b']);
    FakeSocket.last.emit({ type: 'message', roomId: 'a', message: message(2, 'visitor') });
    expect(waiting()).toContain('a');
  });

  it('차단하지 못했으면 차단한 것처럼 보이지 않는다', async () => {
    await online();
    request.mockResolvedValueOnce(json({}, 500));
    expect(await manager.setBlocked('a', true)).toBe(false);
    expect(roomOf('a')?.blocked).toBe(false);
    expect(await manager.setBlocked('a', true)).toBe(true);
    expect(roomOf('a')?.blocked).toBe(true);
  });
});
