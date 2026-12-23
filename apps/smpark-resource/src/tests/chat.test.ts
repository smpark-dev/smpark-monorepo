import { createApp } from '@app';
import { randomUUID } from 'crypto';
import { MongoClient } from 'mongodb';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import request from 'supertest';

import { shutdownGracefully } from '@configs/gracefulShutdown';
import { MAX_STREAMS } from '@handlers/chatStream';
import { createMongoChatRepository } from '@repositories/chatRepository';
import { createChatHub } from '@services/chatHub';
import { createChatService, KEEP_MS, MAX_TEXT_LENGTH, PAGE_SIZE } from '@services/chatService';

import { createTestIssuer } from './helpers/tokens';

import type { ChatMessage } from '@repositories/chatRepository';
import type { Db } from 'mongodb';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';

/**
 * 상담 채팅. 실제 MongoDB(메모리)와 실제 포트를 열어, 방문자와 관리자가 주고받는 과정을 확인한다.
 */
const SITE = 'site-a';
const OTHER_SITE = 'site-b';
const ORIGIN = 'https://a.example';
const OTHER_ORIGIN = 'https://b.example';

type Visitor = { roomId: string; token: string };

describe('상담 채팅', () => {
  let mongod: MongoMemoryServer;
  let client: MongoClient;
  let db: Db;
  let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
  let server: Server;
  let base: string;
  let time: number;
  let hub: ReturnType<typeof createChatHub>;
  let lastAddress = 0;

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    client = new MongoClient(mongod.getUri());
    issuer = await createTestIssuer();
  }, 60_000);
  afterAll(async () => {
    await client?.close();
    await mongod?.stop();
  });

  beforeEach(async () => {
    db = client.db(`chat-${randomUUID()}`);
    time = Date.now();
    hub = createChatHub();
    const service = createChatService({
      repository: createMongoChatRepository(db),
      hub,
      sites: [
        { clientId: SITE, origins: [ORIGIN], managers: ['the-manager'] },
        { clientId: OTHER_SITE, origins: [OTHER_ORIGIN], managers: ['other-manager'] },
      ],
      now: () => new Date(time),
    });
    const app = createApp({
      images: { listImages: async () => [] },
      chat: { service, hub },
      validateToken: issuer.validateToken,
      allowedOrigins: [ORIGIN, OTHER_ORIGIN],
    });
    server = await new Promise<Server>((resolve) => {
      const listening = app.listen(0, () => resolve(listening));
    });
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterEach(async () => {
    hub.closeAll();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
    await db.dropDatabase();
  });

  const open = async (clientId = SITE, origin = ORIGIN): Promise<Visitor> => {
    lastAddress += 1;
    const res = await request(server)
      .post('/chat/rooms')
      .set('Origin', origin)
      .set('CF-Connecting-IP', `10.0.${lastAddress >> 8}.${lastAddress & 255}`)
      .send({ clientId, page: '/network/web-request' });
    expect(res.status).toBe(201);
    return res.body;
  };
  const post = (path: string, token: string, body: object, origin = ORIGIN) =>
    request(server)
      .post(path)
      .set('Origin', origin)
      .set('Authorization', `Bearer ${token}`)
      .send(body);
  const get = (path: string, token: string, origin = ORIGIN) =>
    request(server).get(path).set('Origin', origin).set('Authorization', `Bearer ${token}`);
  const say = (token: string, text: string, id: string = randomUUID()) =>
    post('/chat/room/messages', token, { id, text });
  const openSession = async (sub: string, clientId: string) =>
    request(server)
      .post('/chat/manage/session')
      .set('Authorization', `Bearer ${await issuer.sign({ client_id: clientId }, { sub })}`);
  const manager = async (sub = 'the-manager', clientId = SITE): Promise<string> => {
    const res = await openSession(sub, clientId);
    expect(res.status).toBe(201);
    return res.body.token;
  };
  const texts = (messages: ChatMessage[]) => messages.map((message) => message.text);

  // 연결을 열고, 받은 소식을 하나씩 꺼낸다
  const listen = async (path: string, token: string) => {
    const abort = new AbortController();
    const res = await fetch(base + path, {
      headers: { Origin: ORIGIN, Authorization: `Bearer ${token}` },
      signal: abort.signal,
    });
    const reader = (res.body as ReadableStream<Uint8Array<ArrayBuffer>>)
      .pipeThrough(new TextDecoderStream())
      .getReader();
    let buffer = '';
    const next = async (): Promise<{ type: string; data: Record<string, unknown> } | null> => {
      for (;;) {
        const end = buffer.indexOf('\n\n');
        if (end >= 0) {
          const block = buffer.slice(0, end);
          buffer = buffer.slice(end + 2);
          const type = /^event: (.+)$/m.exec(block)?.[1];
          const data = /^data: (.+)$/m.exec(block)?.[1];
          if (type && data) return { type, data: JSON.parse(data) };
          continue;
        }
        const { value, done } = await reader.read();
        if (done) return null;
        buffer += value;
      }
    };
    return { res, next, close: () => abort.abort() };
  };
  const waitFor = async (check: () => boolean) => {
    for (let i = 0; i < 100 && !check(); i += 1) await new Promise((r) => setTimeout(r, 10));
    expect(check()).toBe(true);
  };

  it('방문자가 말을 걸면 관리자에게 바로 가고, 답이 방문자에게 돌아온다', async () => {
    const visitor = await open();
    const token = await manager();
    const managerStream = await listen('/chat/manage/stream', token);
    const visitorStream = await listen('/chat/room/stream', visitor.token);
    expect((await managerStream.next())?.type).toBe('ready');
    expect((await visitorStream.next())?.type).toBe('ready');

    await say(visitor.token, '질문 있어요').expect(201);
    expect((await managerStream.next())?.data).toMatchObject({
      roomId: visitor.roomId,
      message: { seq: 1, from: 'visitor', text: '질문 있어요' },
    });
    expect((await visitorStream.next())?.data).toMatchObject({ message: { seq: 1 } });

    await post(`/chat/manage/rooms/${visitor.roomId}/messages`, token, {
      id: randomUUID(),
      text: '네, 말씀하세요',
    }).expect(201);
    expect((await visitorStream.next())?.data).toMatchObject({
      message: { seq: 2, from: 'manager', text: '네, 말씀하세요' },
    });
    managerStream.close();
    visitorStream.close();
    await waitFor(() => hub.count(`room:${visitor.roomId}`) === 0);
  });

  describe('누구인지 확인', () => {
    it('방문자는 자기 방만 본다. 요청에 남의 방 번호를 적어도 소용없다', async () => {
      const [one, two] = [await open(), await open()];
      await say(one.token, '첫째의 비밀');

      const res = await get(`/chat/room/messages?roomId=${one.roomId}`, two.token);

      expect(res.body.messages).toEqual([]);
    });

    it('방문자 토큰으로는 관리자 주소를 쓸 수 없다', async () => {
      const { roomId, token } = await open();

      await get('/chat/manage/rooms', token).expect(401);
      await get('/chat/manage/stream', token).expect(401);
      await post(`/chat/manage/rooms/${roomId}/block`, token, { blocked: true }).expect(401);
    });

    it('관리자로 등록되지 않은 계정과 다른 앱의 토큰은 세션을 열지 못한다', async () => {
      expect((await openSession('someone', SITE)).status).toBe(403);
      expect((await openSession('the-manager', OTHER_SITE)).status).toBe(403);
      expect((await openSession('the-manager', 'unknown')).status).toBe(403);
      await request(server).post('/chat/manage/session').expect(401);
    });

    it('다른 사이트의 관리자에게는 방이 없는 것과 같다', async () => {
      const { roomId, token } = await open();
      await say(token, 'A 사이트에 남긴 말');
      const other = await manager('other-manager', OTHER_SITE);
      const room = `/chat/manage/rooms/${roomId}`;

      const list = await get('/chat/manage/rooms', other, OTHER_ORIGIN).expect(200);
      expect(list.body.rooms).toEqual([]);
      await get(`${room}/messages`, other, OTHER_ORIGIN).expect(404);
      const message = { id: randomUUID(), text: '끼어들기' };
      await post(`${room}/messages`, other, message, OTHER_ORIGIN).expect(404);
      await post(`${room}/read`, other, { seq: 1 }, OTHER_ORIGIN).expect(404);
      await post(`${room}/block`, other, { blocked: true }, OTHER_ORIGIN).expect(404);
    });

    it('등록하지 않은 주소에서는 방을 만들지도, 받은 토큰을 쓰지도 못한다', async () => {
      const { token } = await open();
      const create = (origin: string, clientId: unknown) =>
        request(server).post('/chat/rooms').set('Origin', origin).send({ clientId });

      expect((await create('https://evil.example', SITE)).status).toBe(403);
      expect((await create(ORIGIN, 'unknown')).status).toBe(403);
      expect((await create(ORIGIN, { $ne: '' })).status).toBe(403);
      await get('/chat/room/messages', token, 'https://evil.example').expect(403);
    });

    it('토큰이 없거나 틀리면 401, 관리자 토큰은 한 시간 뒤 401', async () => {
      await get('/chat/room/messages', 'wrong').expect(401);
      await request(server).get('/chat/room/messages').set('Origin', ORIGIN).expect(401);
      const token = await manager();
      await get('/chat/manage/rooms', token).expect(200);
      time += 60 * 60 * 1000;
      await get('/chat/manage/rooms', token).expect(401);
    });

    it('DB에는 토큰을 그대로 두지 않는다', async () => {
      const { token } = await open();
      const session = await manager();
      const saved = JSON.stringify([
        await db.collection('chat_rooms').find().toArray(),
        await db.collection('chat_sessions').find().toArray(),
      ]);

      expect(saved).not.toContain(token);
      expect(saved).not.toContain(session);
    });
  });

  describe('메시지', () => {
    it('동시에 보내도 순번이 겹치거나 비지 않는다', async () => {
      const visitor = await open();
      const token = await manager();
      const path = `/chat/manage/rooms/${visitor.roomId}/messages`;

      const sent = await Promise.all([
        ...Array.from({ length: 10 }, (_, i) => say(visitor.token, `방문자 ${i}`)),
        ...Array.from({ length: 10 }, (_, i) =>
          post(path, token, { id: randomUUID(), text: `관리자 ${i}` }),
        ),
      ]);

      expect(sent.map((res) => res.status)).toEqual(Array(20).fill(201));
      const { body } = await get('/chat/room/messages', visitor.token);
      expect(body.messages.map((message: ChatMessage) => message.seq)).toEqual(
        Array.from({ length: 20 }, (_, i) => i + 1),
      );
      const list = await get('/chat/manage/rooms', token);
      expect(list.body.rooms[0]).toMatchObject({
        lastSeq: 20,
        lastText: body.messages[19].text,
        unread: 10,
      });
    });

    it('같은 글을 다시 보내면 한 번만 저장하고 한 번만 알린다', async () => {
      const visitor = await open();
      const stream = await listen('/chat/room/stream', visitor.token);
      await stream.next();
      const id = randomUUID();

      const [first, again] = await Promise.all([
        say(visitor.token, '한 번만', id),
        say(visitor.token, '한 번만', id),
      ]);
      await say(visitor.token, '다음 글');

      expect(again.body).toEqual(first.body);
      expect((await stream.next())?.data).toMatchObject({ message: { text: '한 번만' } });
      expect((await stream.next())?.data).toMatchObject({ message: { text: '다음 글', seq: 2 } });
      stream.close();
    });

    it('끊긴 동안 놓친 글을 마지막 순번 다음부터 받는다', async () => {
      const { token } = await open();
      for (const text of ['하나', '둘', '셋']) await say(token, text);

      const res = await get('/chat/room/messages?after=1', token);

      expect(texts(res.body.messages)).toEqual(['둘', '셋']);
    });

    it('처음에는 최근 것만, 위로 올리면 그 앞을 준다', async () => {
      const { roomId, token } = await open();
      const total = PAGE_SIZE + 5;
      await db.collection('chat_messages').insertMany(
        Array.from({ length: total }, (_, i) => ({
          roomId,
          id: randomUUID(),
          seq: i + 1,
          from: 'visitor',
          text: String(i + 1),
          sentAt: new Date(),
        })),
      );

      const recent = (await get('/chat/room/messages', token)).body.messages;
      const older = (await get(`/chat/room/messages?before=${recent[0].seq}`, token)).body.messages;

      expect(recent).toHaveLength(PAGE_SIZE);
      expect(recent[0].seq).toBe(6);
      expect(texts(older)).toEqual(['1', '2', '3', '4', '5']);
      expect(Object.keys(older[0]).sort()).toEqual(['from', 'id', 'sentAt', 'seq', 'text']);
    });

    it.each([
      ['번호가 UUID가 아님', { id: '1', text: 'x' }],
      ['빈 글', { id: randomUUID(), text: '  ' }],
      ['DB 조건을 넣은 글', { id: randomUUID(), text: { $gt: '' } }],
      ['너무 긴 글', { id: randomUUID(), text: 'a'.repeat(MAX_TEXT_LENGTH + 1) }],
      [
        '다른 사이트로 가는 화면 주소',
        { id: randomUUID(), text: 'x', page: 'https://evil.example' },
      ],
    ])('%s은 400', async (_, body) => {
      const { token } = await open();

      await post('/chat/room/messages', token, body).expect(400);
    });

    it('한글 1,000자는 되고, 너무 큰 요청은 413', async () => {
      const { token } = await open();

      await say(token, '가'.repeat(MAX_TEXT_LENGTH)).expect(201);
      await say(token, '가'.repeat(10_000)).expect(413);
    });
  });

  describe('읽음과 목록', () => {
    it('읽은 자리는 앞으로만 가고, 없는 글까지 읽을 수 없다', async () => {
      const visitor = await open();
      const token = await manager();
      await say(visitor.token, '하나');
      await say(visitor.token, '둘');
      const read = (seq: number) =>
        post(`/chat/manage/rooms/${visitor.roomId}/read`, token, { seq }).expect(204);
      const readSeq = async () =>
        (await get('/chat/room/messages', visitor.token)).body.managerReadSeq;

      await read(99);
      expect(await readSeq()).toBe(2);
      await read(1);
      expect(await readSeq()).toBe(2);
    });

    it('목록에는 안 읽은 수와 보고 있던 화면이 나오고, 말하지 않은 방은 없다', async () => {
      const visitor = await open();
      await open();
      const token = await manager();
      await say(visitor.token, '하나');
      await post('/chat/room/messages', visitor.token, {
        id: randomUUID(),
        text: '둘',
        page: '/os/deadlock',
      });

      const { rooms } = (await get('/chat/manage/rooms', token)).body;

      expect(rooms).toHaveLength(1);
      expect(rooms[0]).toMatchObject({
        id: visitor.roomId,
        unread: 2,
        lastText: '둘',
        lastFrom: 'visitor',
        page: '/os/deadlock',
      });
      expect(rooms[0]).not.toHaveProperty('tokenHash');
    });
  });

  describe('막기와 한도', () => {
    it('막힌 방문자는 보내지 못하고, 풀면 다시 보낸다', async () => {
      const visitor = await open();
      const token = await manager();
      const block = (blocked: boolean) =>
        post(`/chat/manage/rooms/${visitor.roomId}/block`, token, { blocked }).expect(204);

      await block(true);
      expect((await say(visitor.token, 'x')).body.error).toBe('blocked');
      await block(false);
      await say(visitor.token, 'x').expect(201);
    });

    it('10초에 열 번까지 보낸다. 넘으면 429와 다시 보낼 시간을 준다', async () => {
      const { token } = await open();
      for (let i = 0; i < 10; i += 1) await say(token, String(i)).expect(201);

      const res = await say(token, '열한 번째');
      expect(res.status).toBe(429);
      expect(res.headers['retry-after']).toBe('10');

      time += 10_000;
      await say(token, '다시').expect(201);
    });

    it('한 곳에서 방을 끝없이 만들지 못한다. IPv6는 끝자리를 바꿔도 같은 곳이다', async () => {
      const create = (address: string) =>
        request(server)
          .post('/chat/rooms')
          .set('Origin', ORIGIN)
          .set('CF-Connecting-IP', address)
          .send({ clientId: SITE });
      for (let i = 1; i <= 5; i += 1) await create(`2001:db8::${i}`).expect(201);

      await create('2001:db8:0:0:9::1').expect(429);
      await create('2001:db8:1::1').expect(201);
    });

    it('연결은 방 하나에 정해진 수까지', async () => {
      const { token } = await open();
      const streams = await Promise.all(
        Array.from({ length: MAX_STREAMS }, () => listen('/chat/room/stream', token)),
      );

      await get('/chat/room/stream', token).expect(429);
      streams.forEach((stream) => stream.close());
    });

    it('대화는 마지막 말에서 90일, 말하지 않은 방은 하루 뒤에 지워지게 적는다', async () => {
      const { roomId, token } = await open();
      const rooms = db.collection<{ _id: string; expiresAt: Date }>('chat_rooms');
      const left = async () =>
        ((await rooms.findOne({ _id: roomId }))?.expiresAt.getTime() ?? 0) - time;

      expect(await left()).toBe(24 * 60 * 60 * 1000);
      await say(token, '안녕하세요');
      expect(await left()).toBe(KEEP_MS);
      const indexes = await db.collection('chat_messages').indexes();
      expect(indexes).toContainEqual(
        expect.objectContaining({ key: { expiresAt: 1 }, expireAfterSeconds: 0 }),
      );
    });
  });

  it('채팅이 연결되어 있어도 서버가 제때 꺼진다', async () => {
    const { token } = await open();
    const stream = await listen('/chat/room/stream', token);
    await stream.next();

    hub.closeAll();
    const code = await shutdownGracefully({ server, cleanups: [], timeoutMs: 3000 });

    expect(code).toBe(0);
    expect(await stream.next()).toBeNull();
  });

  it('설정이 없으면 주소가 없다(404)', async () => {
    const off = createApp({
      images: { listImages: async () => [] },
      validateToken: issuer.validateToken,
      allowedOrigins: [ORIGIN],
    }).callback();

    await request(off).post('/chat/rooms').set('Origin', ORIGIN).send({}).expect(404);
  });
});
