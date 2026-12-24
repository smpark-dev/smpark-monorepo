import { createApp } from '@app';
import { createHash, generateKeyPairSync, randomUUID } from 'crypto';
import { decodeJwt, SignJWT } from 'jose';
import { MongoClient } from 'mongodb';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import request from 'supertest';
import { WebSocket } from 'ws';

import { shutdownGracefully } from '@configs/gracefulShutdown';
import { attachChatSocket, CLOSE, MAX_SOCKETS } from '@handlers/chatSocket';
import { createMongoChatRepository } from '@repositories/chatRepository';
import { createChatHub } from '@services/chatHub';
import {
  ALERT_AFTER_MS,
  ALERT_UNTIL_MS,
  createChatService,
  KEEP_MS,
  LOGIN_SESSION_MS,
  MAX_TEXT_LENGTH,
  PAGE_SIZE,
} from '@services/chatService';
import { createChatSites, REMEMBER_MS, STALE_MS } from '@services/chatSites';
import { createSpaceTokenVerifier } from '@services/verifySpaceToken';

import { createTestIssuer } from './helpers/tokens';

import type { ChatMessage } from '@repositories/chatRepository';
import type { Db } from 'mongodb';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';

/**
 * 채팅. 실제 MongoDB(메모리)와 실제 포트를 열어, 방문자와 관리자가 주고받는 과정을 확인한다.
 */
const SITE = 'site-a';
const OTHER_SITE = 'site-b';
const ORIGIN = 'https://a.example';
const OTHER_ORIGIN = 'https://b.example';

type Visitor = { roomId: string; token: string };

const spaceKeys = generateKeyPairSync('ed25519');
// 구글로 로그인한 사람임을 space가 증명한다
const proveGoogle = (email?: string) =>
  new SignJWT({ email })
    .setProtectedHeader({ alg: 'EdDSA' })
    .setIssuer('smpark-space')
    .setAudience('smpark-resource')
    .setSubject('google:123')
    .setIssuedAt()
    .setExpirationTime('1m')
    .sign(spaceKeys.privateKey);

describe('채팅', () => {
  let mongod: MongoMemoryServer;
  let client: MongoClient;
  let db: Db;
  let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
  let server: Server;
  let base: string;
  let time: number;
  let hub: ReturnType<typeof createChatHub>;
  let lastAddress = 0;
  let registration: { version: string; managers: string[] };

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
    registration = { version: 'v1', managers: ['other-manager'] };
    hub = createChatHub();
    const service = createChatService({
      repository: createMongoChatRepository(db),
      hub,
      sites: createChatSites({
        fixed: [{ clientId: SITE, origins: [ORIGIN], managers: ['the-manager'] }],
        // 다른 사이트는 인증 서버에 등록한 곳이다
        directory: {
          findSite: async (clientId) =>
            clientId === OTHER_SITE
              ? { clientId, origin: OTHER_ORIGIN, version: registration.version }
              : undefined,
          isManager: async (token) => registration.managers.includes(decodeJwt(token).sub ?? ''),
        },
        now: () => time,
      }),
      login: { url: 'https://auth.example', verifyTicket: issuer.verifyTicket },
      verifyAlert: issuer.verifyAlert,
      now: () => new Date(time),
    });
    const app = createApp({
      chat: service,
      study: {
        records: {} as never,
        notes: {} as never,
        clientId: SITE,
        verifySpaceToken: createSpaceTokenVerifier(
          spaceKeys.publicKey.export({ type: 'spki', format: 'der' }).toString('base64'),
        ),
      },
      validateToken: issuer.validateToken,
      allowedOrigins: [ORIGIN],
    });
    server = await new Promise<Server>((resolve) => {
      const listening = app.listen(0, () => resolve(listening));
    });
    attachChatSocket(server, service, hub);
    base = `ws://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterEach(async () => {
    hub.closeAll();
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

  type Received = Record<string, unknown> & { type: string; message: ChatMessage };
  let lastPeer = 0;
  // 웹소켓을 열고, 받은 것을 하나씩 꺼낸다
  const dial = async (path: string, origin = ORIGIN) => {
    lastPeer += 1;
    const headers = { 'CF-Connecting-IP': `10.1.${lastPeer >> 8}.${lastPeer & 255}` };
    const ws = new WebSocket(base + path, { origin, headers });
    const inbox: Received[] = [];
    const waiting: Array<(message: Received) => void> = [];
    ws.on('message', (data) => {
      const message = JSON.parse(data.toString());
      const next = waiting.shift();
      if (next) next(message);
      else inbox.push(message);
    });
    const closed = new Promise<number>((resolve) => {
      ws.on('close', resolve);
    });
    await new Promise((resolve, reject) => {
      ws.once('open', resolve);
      ws.once('error', reject);
    });
    const send = (message: object) => ws.send(JSON.stringify(message));
    const next = async () =>
      inbox.shift() ?? new Promise<Received>((resolve) => waiting.push(resolve));
    // 종류가 맞는 것이 나올 때까지 꺼낸다
    const until = async (...types: string[]): Promise<Received> => {
      const message = await next();
      return types.includes(message.type) ? message : until(...types);
    };
    return { ws, send, next, until, closed };
  };
  const connect = async (path: string, token: string, origin = ORIGIN) => {
    const socket = await dial(path, origin);
    socket.send({ type: 'auth', token });
    expect(await socket.next()).toEqual({ type: 'ready' });
    return {
      ...socket,
      // 보내고 답(저장됨 또는 오류)을 기다린다
      say: (text: unknown, more: object = {}) => {
        socket.send({ type: 'send', id: randomUUID(), text, ...more });
        return socket.until('sent', 'error');
      },
    };
  };
  const visit = (token: string) => connect('/chat/room/socket', token);
  const manage = (token: string) => connect('/chat/manage/socket', token);
  const waitFor = async (check: () => boolean) => {
    for (let i = 0; i < 100 && !check(); i += 1) await new Promise((r) => setTimeout(r, 10));
    expect(check()).toBe(true);
  };

  it('방문자가 말을 걸면 관리자에게 바로 가고, 답과 읽음이 방문자에게 돌아온다', async () => {
    const { roomId, token } = await open();
    const visitor = await visit(token);
    const answerer = await manage(await manager());

    expect((await visitor.say('질문 있어요')).message).toMatchObject({ seq: 1, from: 'visitor' });
    expect(await answerer.next()).toMatchObject({
      type: 'message',
      roomId,
      message: { seq: 1, from: 'visitor', text: '질문 있어요' },
    });

    answerer.send({ type: 'read', roomId, seq: 1 });
    expect(await visitor.until('read')).toMatchObject({ side: 'manager', seq: 1 });
    await answerer.say('네, 말씀하세요', { roomId });
    expect((await visitor.until('message')).message).toMatchObject({
      seq: 2,
      from: 'manager',
      text: '네, 말씀하세요',
    });

    visitor.ws.close();
    await waitFor(() => hub.count(`room:${roomId}`) === 0);
  });

  describe('누구인지 확인', () => {
    it('방문자는 자기 방만 본다. 요청에 남의 방 번호를 적어도 소용없다', async () => {
      const [one, two] = [await open(), await open()];
      const [first, second] = [await visit(one.token), await visit(two.token)];
      await first.say('첫째의 비밀');
      await second.say('둘째', { roomId: one.roomId });

      const res = await get(`/chat/room/messages?roomId=${one.roomId}`, two.token);

      expect(texts(res.body.messages)).toEqual(['둘째']);
    });

    it('방문자 토큰으로는 관리자 주소를 쓸 수 없다', async () => {
      const { roomId, token } = await open();

      await get('/chat/manage/rooms', token).expect(401);
      const socket = await dial('/chat/manage/socket');
      socket.send({ type: 'auth', token });
      expect(await socket.closed).toBe(CLOSE.unauthorized);
      await post(`/chat/manage/rooms/${roomId}/block`, token, { blocked: true }).expect(401);
    });

    it('관리자로 등록되지 않은 계정과 다른 앱의 토큰은 세션을 열지 못한다', async () => {
      expect((await openSession('someone', SITE)).status).toBe(403);
      expect((await openSession('the-manager', OTHER_SITE)).status).toBe(403);
      expect((await openSession('the-manager', 'unknown')).status).toBe(403);
      await request(server).post('/chat/manage/session').expect(401);
    });

    it('space가 써 준 증명서로는 답하는 사람이 될 수 없다', async () => {
      await post('/chat/manage/session', await proveGoogle(), {}).expect(401);
    });

    it('등록한 사이트의 목록에서 빠지면, 이미 받은 토큰도 1분 안에 막힌다', async () => {
      const token = await manager('other-manager', OTHER_SITE);
      const rooms = () => get('/chat/manage/rooms', token, OTHER_ORIGIN);
      await rooms().expect(200);

      registration = { version: 'v2', managers: ['new-manager'] };
      time += REMEMBER_MS;
      await rooms().expect(401);
      expect((await openSession('other-manager', OTHER_SITE)).status).toBe(403);
      await manager('new-manager', OTHER_SITE);
    });

    it('등록만 고치고 아직 답하는 사람이면, 새 토큰을 받아 이어 간다', async () => {
      const token = await manager('other-manager', OTHER_SITE);
      registration.version = 'v2';
      time += REMEMBER_MS;
      await get('/chat/manage/rooms', token, OTHER_ORIGIN).expect(401);
      const renewed = await manager('other-manager', OTHER_SITE);
      await get('/chat/manage/rooms', renewed, OTHER_ORIGIN).expect(200);
    });

    it('어느 사이트의 브라우저에서도 부를 수 있지만, 쿠키는 받지 않는다', async () => {
      const res = await request(server)
        .options('/chat/rooms')
        .set('Origin', OTHER_ORIGIN)
        .set('Access-Control-Request-Method', 'POST')
        .expect(204);
      expect(res.headers['access-control-allow-origin']).toBe('*');
      expect(res.headers['access-control-allow-credentials']).toBeUndefined();
    });

    it('인증 서버가 멈춰 사이트를 확인하지 못한 것을 틀린 토큰이라고 하지 않는다', async () => {
      const error = jest.spyOn(console, 'error').mockImplementation(() => undefined);
      const { token } = await open(OTHER_SITE, OTHER_ORIGIN);
      registration = undefined as never;
      time += STALE_MS + 1;
      await get('/chat/room/messages', token, OTHER_ORIGIN).expect(503);
      const socket = await dial('/chat/room/socket', OTHER_ORIGIN);
      socket.send({ type: 'auth', token });
      expect(await socket.closed).toBe(CLOSE.restarting);
      error.mockRestore();
    });

    it('다른 사이트의 관리자에게는 방이 없는 것과 같다', async () => {
      const { roomId, token } = await open();
      await (await visit(token)).say('A 사이트에 남긴 말');
      const other = await manager('other-manager', OTHER_SITE);
      const room = `/chat/manage/rooms/${roomId}`;

      const list = await get('/chat/manage/rooms', other, OTHER_ORIGIN).expect(200);
      expect(list.body.rooms).toEqual([]);
      await get(`${room}/messages`, other, OTHER_ORIGIN).expect(404);
      const socket = await connect('/chat/manage/socket', other, OTHER_ORIGIN);
      expect(await socket.say('끼어들기', { roomId })).toMatchObject({ error: 'not_found' });
      expect(await socket.say('끼어들기', { roomId: { $ne: '' } })).toMatchObject({
        error: 'not_found',
      });
      socket.send({ type: 'read', roomId, seq: 1 });
      expect(await socket.next()).toMatchObject({ error: 'not_found' });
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
      const stranger = await dial('/chat/room/socket', 'https://evil.example');
      stranger.send({ type: 'auth', token });
      expect(await stranger.next()).toMatchObject({ error: 'origin_not_allowed' });
      expect(await stranger.closed).toBe(CLOSE.unauthorized);
      // 등록한 사이트라도 다른 사이트의 토큰은 쓰지 못한다
      const other = await dial('/chat/room/socket', OTHER_ORIGIN);
      other.send({ type: 'auth', token });
      expect(await other.closed).toBe(CLOSE.unauthorized);
    });

    it('누구인지 말하기 전에는 아무것도 할 수 없다', async () => {
      const { token } = await open();
      const socket = await dial('/chat/room/socket');

      socket.send({ type: 'send', id: randomUUID(), text: '먼저 보내기' });

      expect((await socket.next()).error).toBe('invalid_token');
      expect(await socket.closed).toBe(CLOSE.unauthorized);
      expect((await get('/chat/room/messages', token)).body.messages).toEqual([]);
    });

    it('연결된 뒤에 기한이 지나도 보내지 못하고 끊긴다', async () => {
      const { roomId } = await open();
      const socket = await manage(await manager());
      time += 60 * 60 * 1000;

      expect(await socket.say('늦은 답', { roomId })).toMatchObject({ error: 'invalid_token' });
      expect(await socket.closed).toBe(CLOSE.unauthorized);
    });

    describe('서버가 없는 사이트의 로그인', () => {
      const codeVerifier = 'v'.repeat(43);
      const codeChallenge = createHash('sha256').update(codeVerifier).digest('base64url');
      const ticket = (claims: object = {}, options: object = {}) =>
        issuer.sign(
          {
            client_id: OTHER_SITE,
            code_challenge: codeChallenge,
            version: registration.version,
            ...claims,
          },
          { sub: 'other-manager', aud: 'smpark-chat-login', exp: '1m', ...options },
        );
      const login = async (body: object, origin = OTHER_ORIGIN) =>
        request(server).post('/chat/manage/login').set('Origin', origin).send(body);

      it('로그인하러 인증 서버로 보낸다', async () => {
        const res = await request(server)
          .get('/chat/manage/login')
          .query({ client_id: OTHER_SITE, return_url: `${OTHER_ORIGIN}/?a=1`, code_challenge: 'c' })
          .expect(302);
        const url = new URL(res.headers.location);
        expect(url.origin + url.pathname).toBe('https://auth.example/oauth/chat/login');
        expect(Object.fromEntries(url.searchParams)).toEqual({
          client_id: OTHER_SITE,
          return_url: `${OTHER_ORIGIN}/?a=1`,
          code_challenge: 'c',
        });
      });

      it('표를 채팅 토큰으로 바꿔 일주일 쓰고, 로그아웃하면 그 토큰은 끝난다', async () => {
        const first = await login({ ticket: await ticket(), codeVerifier });
        expect(first.status).toBe(201);
        expect(first.body.expiresIn).toBe(LOGIN_SESSION_MS / 1000);
        const { token } = first.body;
        await get('/chat/manage/rooms', token, OTHER_ORIGIN).expect(200);
        await post('/chat/manage/logout', token, {}, OTHER_ORIGIN).expect(204);
        await get('/chat/manage/rooms', token, OTHER_ORIGIN).expect(401);

        const second = await login({ ticket: await ticket(), codeVerifier });
        time += LOGIN_SESSION_MS - 1;
        await get('/chat/manage/rooms', second.body.token, OTHER_ORIGIN).expect(200);
        time += 1;
        await get('/chat/manage/rooms', second.body.token, OTHER_ORIGIN).expect(401);
      });

      it('표를 훔치거나 꾸미거나 다른 사이트에서 쓰면 받지 않는다', async () => {
        const good = await ticket();
        expect((await login({ ticket: good, codeVerifier: 'x'.repeat(43) })).status).toBe(401);
        expect((await login({ ticket: good, codeVerifier }, ORIGIN)).status).toBe(403);
        expect((await login({ ticket: good })).status).toBe(400);
        expect((await login({ ticket: 'made.up.ticket', codeVerifier })).status).toBe(401);
        // access 토큰은 표가 아니고, 표는 access 토큰이 아니다
        const accessToken = await ticket({}, { aud: 'smpark-resource' });
        expect((await login({ ticket: accessToken, codeVerifier })).status).toBe(401);
        await post('/chat/manage/session', good, {}).expect(401);
        const old = await ticket({}, { exp: Math.floor(Date.now() / 1000) - 1 });
        expect((await login({ ticket: old, codeVerifier })).status).toBe(401);
      });

      it('방금 등록을 바꿨어도 바로 들어가고, 그 뒤에 또 바뀌면 막힌다', async () => {
        // 옛 등록 정보를 기억하게 한다
        await open(OTHER_SITE, OTHER_ORIGIN);
        const old = await ticket();
        registration.version = 'v2';
        const { status, body } = await login({ ticket: await ticket(), codeVerifier });
        expect(status).toBe(201);
        await get('/chat/manage/rooms', body.token, OTHER_ORIGIN).expect(200);
        expect((await login({ ticket: old, codeVerifier })).status).toBe(401);

        registration.version = 'v3';
        time += REMEMBER_MS;
        await get('/chat/manage/rooms', body.token, OTHER_ORIGIN).expect(401);
      });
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
      const { roomId, token: visitorToken } = await open();
      const token = await manager();
      // 한 연결은 차례대로 처리하므로, 서로 부딪히게 연결을 여러 개 연다
      const sockets = await Promise.all([
        ...Array.from({ length: 4 }, () => visit(visitorToken)),
        ...Array.from({ length: 4 }, () => manage(token)),
      ]);

      const sent = await Promise.all(
        sockets.flatMap((socket, i) => [
          socket.say(`${i} 하나`, { roomId }),
          socket.say(`${i} 둘`, { roomId }),
        ]),
      );

      expect(sent.map((message) => message.type)).toEqual(Array(16).fill('sent'));
      const { body } = await get('/chat/room/messages', visitorToken);
      expect(body.messages.map((message: ChatMessage) => message.seq)).toEqual(
        Array.from({ length: 16 }, (_, i) => i + 1),
      );
      const list = await get('/chat/manage/rooms', token);
      expect(list.body.rooms[0]).toMatchObject({
        lastSeq: 16,
        lastText: body.messages[15].text,
        unread: 8,
      });
    });

    it('같은 글을 다시 보내면 한 번만 저장하고 한 번만 알린다', async () => {
      const { roomId, token } = await open();
      const one = await visit(token);
      const two = await visit(token);
      const answerer = await manage(await manager());
      const id = randomUUID();

      const [first, again] = await Promise.all([
        one.say('한 번만', { id }),
        two.say('한 번만', { id }),
      ]);
      await one.say('다음 글');

      expect(again.message).toEqual(first.message);
      expect(await answerer.next()).toMatchObject({ roomId, message: { text: '한 번만' } });
      expect(await answerer.next()).toMatchObject({ message: { text: '다음 글', seq: 2 } });
    });

    it('한 연결에서 연달아 보내면 보낸 차례대로 저장된다', async () => {
      const { token } = await open();
      const socket = await visit(token);
      const words = ['하나', '둘', '셋', '넷', '다섯'];

      await Promise.all(words.map((word) => socket.say(word)));

      expect(texts((await get('/chat/room/messages', token)).body.messages)).toEqual(words);
    });

    it('끊긴 동안 놓친 글을 마지막 순번 다음부터 받는다', async () => {
      const { token } = await open();
      const socket = await visit(token);
      for (const text of ['하나', '둘', '셋']) await socket.say(text);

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
    ])('%s은 저장하지 않고, 어느 글이 잘못됐는지 알려 준다', async (_, body) => {
      const { token } = await open();
      const socket = await visit(token);

      const answer = await socket.say(body.text, body);

      expect(answer).toEqual({ type: 'error', id: body.id, error: 'invalid_request' });
      expect((await get('/chat/room/messages', token)).body.messages).toEqual([]);
    });

    it('JSON이 아닌 것과 모르는 종류는 오류로 답하고 연결은 그대로다', async () => {
      const socket = await visit((await open()).token);

      socket.ws.send('안녕');
      expect((await socket.next()).error).toBe('invalid_request');
      socket.send({ type: 'delete' });
      expect((await socket.next()).error).toBe('invalid_request');
      expect((await socket.say('그래도 보낸다')).type).toBe('sent');
    });

    it('한글 1,000자는 되고, 너무 큰 것은 다 받지 않고 끊는다', async () => {
      const socket = await visit((await open()).token);

      expect((await socket.say('가'.repeat(MAX_TEXT_LENGTH))).type).toBe('sent');
      socket.send({ type: 'send', id: randomUUID(), text: '가'.repeat(10_000) });
      expect(await socket.closed).toBe(1009);
    });
  });

  describe('읽음과 목록', () => {
    it('읽은 자리는 앞으로만 가고, 없는 글까지 읽을 수 없다', async () => {
      const { roomId, token } = await open();
      const visitor = await visit(token);
      const answerer = await manage(await manager());
      await visitor.say('하나');
      await visitor.say('둘');
      const read = async (seq: number) => {
        answerer.send({ type: 'read', roomId, seq });
        // 차례대로 처리하므로, 뒤이은 요청의 답이 오면 읽음도 끝난 것이다
        answerer.send({ type: 'ping' });
        await answerer.until('error');
      };
      const readSeq = async () => (await get('/chat/room/messages', token)).body.managerReadSeq;

      await read(99);
      expect(await readSeq()).toBe(2);
      await read(1);
      expect(await readSeq()).toBe(2);
    });

    it('목록에는 안 읽은 수와 보고 있던 화면이 나오고, 말하지 않은 방은 없다', async () => {
      const visitor = await open();
      await open();
      const token = await manager();
      const socket = await visit(visitor.token);
      await socket.say('하나');
      await socket.say('둘', { page: '/os/deadlock' });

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

    it('끝낸 자리를 적는다. 누르는 사이에 온 글과 없는 글은 끝난 것이 되지 않는다', async () => {
      const visitor = await open();
      const token = await manager();
      const finish = (seq: unknown, by = token, origin = ORIGIN) =>
        post(`/chat/manage/rooms/${visitor.roomId}/done`, by, { seq }, origin);
      const doneSeq = async () =>
        (await get('/chat/manage/rooms', token).expect(200)).body.rooms[0].doneSeq;
      const socket = await visit(visitor.token);
      await socket.say('고맙습니다');
      // 이 칸이 생기기 전에 만든 방
      await db.collection('chat_rooms').updateOne({}, { $unset: { doneSeq: 1 } });
      expect(await doneSeq()).toBe(0);

      await socket.say('아, 하나만 더요');
      await finish(1).expect(204);
      expect(await doneSeq()).toBe(1);
      await finish(99).expect(204);
      expect(await doneSeq()).toBe(2);

      await finish('2').expect(400);
      await finish(1, await manager('other-manager', OTHER_SITE), OTHER_ORIGIN).expect(404);
      await finish(1, visitor.token).expect(401);
    });
  });

  describe('막기와 한도', () => {
    it('막힌 방문자는 보내지 못하고, 풀면 다시 보낸다', async () => {
      const visitor = await open();
      const token = await manager();
      const block = (blocked: boolean) =>
        post(`/chat/manage/rooms/${visitor.roomId}/block`, token, { blocked }).expect(204);

      const socket = await visit(visitor.token);

      await block(true);
      expect(await socket.say('x')).toMatchObject({ error: 'blocked' });
      await block(false);
      expect((await socket.say('x')).type).toBe('sent');
    });

    it('10초에 열 번까지 보낸다. 넘으면 언제 다시 보낼 수 있는지 알려 준다', async () => {
      const socket = await visit((await open()).token);
      for (let i = 0; i < 10; i += 1) expect((await socket.say(String(i))).type).toBe('sent');

      expect(await socket.say('열한 번째')).toMatchObject({
        error: 'too_many_requests',
        retryAfter: 10,
      });

      time += 10_000;
      expect((await socket.say('다시')).type).toBe('sent');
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
      const sockets = await Promise.all(Array.from({ length: MAX_SOCKETS }, () => visit(token)));

      const extra = await dial('/chat/room/socket');
      extra.send({ type: 'auth', token });
      expect(await extra.closed).toBe(CLOSE.tooMany);

      sockets[0].ws.close();
      await sockets[0].closed;
      await visit(token);
    });

    it('대화는 마지막 말에서 90일, 말하지 않은 방은 하루 뒤에 지워지게 적는다', async () => {
      const { roomId, token } = await open();
      const rooms = db.collection<{ _id: string; expiresAt: Date }>('chat_rooms');
      const left = async () =>
        ((await rooms.findOne({ _id: roomId }))?.expiresAt.getTime() ?? 0) - time;

      expect(await left()).toBe(24 * 60 * 60 * 1000);
      await (await visit(token)).say('안녕하세요');
      expect(await left()).toBe(KEEP_MS);
      const indexes = await db.collection('chat_messages').indexes();
      expect(indexes).toContainEqual(
        expect.objectContaining({ key: { expiresAt: 1 }, expireAfterSeconds: 0 }),
      );
    });
  });

  describe('메일로 알릴 대화', () => {
    const alertToken = (aud = 'smpark-chat-alerts') => issuer.sign({}, { aud, sub: '' });
    const ask = async () => {
      const res = await request(server)
        .get('/chat/alerts')
        .set('Authorization', `Bearer ${await alertToken()}`);
      expect(res.status).toBe(200);
      return res.body.sites;
    };
    const markSent = async (rooms: unknown) =>
      request(server)
        .post('/chat/alerts/sent')
        .set('Authorization', `Bearer ${await alertToken()}`)
        .send({ rooms });

    it('3분 동안 보지 않은 대화를 한 번만 알리고, 본 뒤에 또 물으면 다시 알린다', async () => {
      const { roomId, token } = await open();
      const visitor = await visit(token);
      await visitor.say('계신가요');
      await visitor.say('궁금한 게 있어요');
      expect(await ask()).toEqual([]);

      time += ALERT_AFTER_MS;
      const [site, ...others] = await ask();
      expect(others).toEqual([]);
      expect(site).toEqual({
        client_id: SITE,
        managers: ['the-manager'],
        rooms: [{ id: roomId, number: expect.any(Number), seq: 2 }],
      });
      // 적기 전까지는 다시 나온다. 메일을 보내다 실패했을 수 있다
      expect(await ask()).toHaveLength(1);
      expect((await markSent([{ id: roomId, seq: 2 }])).status).toBe(204);
      await visitor.say('한 번 더요');
      time += ALERT_AFTER_MS;
      expect(await ask()).toEqual([]);

      const answerer = await manage(await manager());
      answerer.send({ type: 'read', roomId, seq: 3 });
      await visitor.until('read');
      await visitor.say('하나 더 있어요');
      time += ALERT_AFTER_MS;
      expect((await ask())[0].rooms).toMatchObject([{ seq: 4 }]);
    });

    it('답했거나, 보았거나, 끝냈거나, 막은 대화는 알리지 않는다', async () => {
      const session = await manager();
      const answerer = await manage(session);
      const rooms = [];
      for (let i = 0; i < 4; i += 1) {
        const room = await open();
        const visitor = await visit(room.token);
        await visitor.say('안녕하세요');
        rooms.push({ ...room, visitor });
      }
      const [answered, seen, finished, blocked] = rooms;
      await answerer.say('네', { roomId: answered.roomId });
      answerer.send({ type: 'read', roomId: seen.roomId, seq: 1 });
      await seen.visitor.until('read');
      await post(`/chat/manage/rooms/${finished.roomId}/done`, session, { seq: 1 }).expect(204);
      await post(`/chat/manage/rooms/${blocked.roomId}/block`, session, { blocked: true }).expect(
        204,
      );

      time += ALERT_AFTER_MS;
      expect(await ask()).toEqual([]);
    });

    it('사이트마다 묶고, 등록한 관리자는 여기서 알려 주지 않는다', async () => {
      await (await visit((await open()).token)).say('하나');
      const other = await open(OTHER_SITE, OTHER_ORIGIN);
      await (await connect('/chat/room/socket', other.token, OTHER_ORIGIN)).say('둘');
      time += ALERT_AFTER_MS;

      const sites = await ask();
      expect(sites).toHaveLength(2);
      expect(sites).toContainEqual(
        expect.objectContaining({ client_id: OTHER_SITE, managers: [] }),
      );
    });

    it('한 시간이 지난 대화는 포기한다', async () => {
      await (await visit((await open()).token)).say('안녕하세요');
      time += ALERT_UNTIL_MS;
      expect(await ask()).toEqual([]);
    });

    it('인증 서버의 알림 토큰만 받는다', async () => {
      const status = async (token: string) =>
        (await request(server).get('/chat/alerts').set('Authorization', `Bearer ${token}`)).status;
      expect(await status('')).toBe(401);
      expect(await status(await issuer.sign())).toBe(401);
      expect(await status(await alertToken('smpark-chat-login'))).toBe(401);
      expect(await status(await manager())).toBe(401);
      expect(await status(await issuer.sign({}, { aud: 'smpark-chat-alerts', exp: 1 }))).toBe(401);

      expect((await markSent('모두')).status).toBe(400);
      expect((await markSent([{ id: { $ne: '' }, seq: 1 }])).status).toBe(400);
      await request(server).post('/chat/alerts/sent').send({ rooms: [] }).expect(401);
    });
  });

  describe('방문자가 남긴 이메일', () => {
    const EMAIL = 'visitor@example.com';
    const alertToken = () => issuer.sign({}, { aud: 'smpark-chat-alerts', sub: '' });
    const ask = async () => {
      const res = await request(server)
        .get('/chat/alerts/replies')
        .set('Authorization', `Bearer ${await alertToken()}`);
      expect(res.status).toBe(200);
      return res.body.rooms;
    };
    const markSent = async (roomId: string, seq: number) =>
      request(server)
        .post('/chat/alerts/replies/sent')
        .set('Authorization', `Bearer ${await alertToken()}`)
        .send({ rooms: [{ id: roomId, seq }] })
        .expect(204);
    const link = async (roomToken: unknown, clientId = SITE) =>
      request(server)
        .put('/chat/room/account')
        .set(
          'Authorization',
          `Bearer ${await issuer.sign({ client_id: clientId, email: EMAIL }, { sub: 'tester' })}`,
        )
        .send({ roomToken });
    const linkGoogle = async (roomToken: string, email?: string) => {
      const proof = await proveGoogle(email);
      return request(server)
        .put('/chat/room/account')
        .set('Authorization', `Bearer ${proof}`)
        .send({ roomToken });
    };
    // 방문자가 묻고, 관리자가 답한 방
    const answered = async ({ isLinked = true } = {}) => {
      const room = await open();
      const visitor = await visit(room.token);
      await visitor.say('질문', { page: '/shop/1' });
      if (isLinked) expect((await link(room.token)).body).toEqual({ linked: true });
      const answerer = await manage(await manager());
      await answerer.say('답', { roomId: room.roomId });
      return { ...room, visitor, answerer };
    };
    const mailOf = async (token: string) => (await get('/chat/room/messages', token)).body.mail;

    it('3분 동안 보지 않은 답을 한 번만 알리고, 본 뒤에 또 답하면 다시 알린다', async () => {
      const { roomId, visitor, answerer } = await answered();
      expect(await ask()).toEqual([]);
      time += ALERT_AFTER_MS;
      // smpark 계정은 아이디만 준다. 토큰에 이메일이 있어도 쓰지 않는다
      const reply = { id: roomId, client_id: SITE, account: 'tester', page: '/shop/1', seq: 2 };
      expect(await ask()).toEqual([reply]);
      await markSent(roomId, 2);
      await answerer.say('하나 더', { roomId });
      time += ALERT_AFTER_MS;
      expect(await ask()).toEqual([]);

      visitor.send({ type: 'read', seq: 3 });
      await answerer.until('read');
      await answerer.say('또 하나', { roomId });
      time += ALERT_AFTER_MS;
      expect(await ask()).toEqual([{ ...reply, seq: 4 }]);
    });

    it('로그인하지 않았거나 이미 본 답은 알리지 않는다', async () => {
      const { token } = await answered({ isLinked: false });
      expect(await mailOf(token)).toBeUndefined();
      const seen = await answered();
      seen.visitor.send({ type: 'read', seq: 2 });
      await seen.answerer.until('read');
      time += ALERT_AFTER_MS;
      expect(await ask()).toEqual([]);
    });

    it('방의 토큰과 그 사이트의 로그인이 모두 있어야 잇는다', async () => {
      const { token } = await answered({ isLinked: false });
      expect((await link(token, OTHER_SITE)).status).toBe(404);
      expect((await link('wrong')).status).toBe(404);
      expect((await link({ $ne: '' })).status).toBe(400);
      await request(server).put('/chat/room/account').send({ roomToken: token }).expect(401);
      expect(await mailOf(token)).toBeUndefined();
    });

    it('구글·깃허브는 space가 증명한 이메일로만 잇고, 계정을 바꾸면 앞의 이메일을 지운다', async () => {
      const { roomId, token } = await answered({ isLinked: false });
      const wrong = ['a@b.com,c@d.com', 'a@b.com\nBcc: c@d.com', '이름 <a@b.com>', 'a@localhost'];
      for (const email of [undefined, ...wrong, `${'a'.repeat(250)}@b.com`]) {
        expect((await linkGoogle(token, email)).body).toEqual({ linked: false });
      }
      // space의 증명서로는 다른 사이트의 방을 잇지 못한다
      const other = await open(OTHER_SITE, OTHER_ORIGIN);
      expect((await linkGoogle(other.token, EMAIL)).status).toBe(404);

      expect((await linkGoogle(token, EMAIL)).body).toEqual({ linked: true });
      time += ALERT_AFTER_MS;
      const reply = { id: roomId, client_id: SITE, page: '/shop/1', seq: 2 };
      expect(await ask()).toEqual([{ ...reply, account: 'google:123', email: EMAIL }]);
      await link(token);
      expect(await ask()).toEqual([{ ...reply, account: 'tester' }]);
    });

    it('그만 받으면 다시 들어와도 잇지 않고, 다시 받을 수 있다', async () => {
      const { token } = await answered();
      expect(await mailOf(token)).toBe('on');
      time += ALERT_AFTER_MS;
      await post('/chat/room/mail', token, { on: false }).expect(204);
      expect((await link(token)).body).toEqual({ linked: false });
      expect(await mailOf(token)).toBe('off');
      expect(await ask()).toEqual([]);

      await post('/chat/room/mail', token, { on: true }).expect(204);
      expect(await mailOf(token)).toBeUndefined();
      expect((await link(token)).body).toEqual({ linked: true });
      expect(await ask()).toHaveLength(1);

      await post('/chat/room/mail', token, { on: 'yes' }).expect(400);
      await post('/chat/room/mail', 'wrong', { on: true }).expect(401);
      await post('/chat/room/mail', token, { on: true }, OTHER_ORIGIN).expect(403);
    });

    it('관리자에게 smpark 계정은 아이디로 알리고, 답 메일을 그만 받아도 그대로 보인다', async () => {
      const { roomId, token } = await open();
      const visitor = await visit(token);
      await visitor.say('질문');
      const session = await manager();
      const answerer = await manage(session);
      const loginOf = async () => (await get('/chat/manage/rooms', session)).body.rooms[0].login;
      expect(await loginOf()).toBeUndefined();

      await link(token);
      const login = { provider: 'smpark', id: 'tester' };
      // 보고 있던 화면도 바로 바뀐다
      expect(await answerer.until('login')).toEqual({ type: 'login', roomId, login });
      await post('/chat/room/mail', token, { on: false }).expect(204);
      expect(await loginOf()).toEqual(login);

      const other = await open();
      await (await visit(other.token)).say('저도요');
      await post('/chat/room/mail', other.token, { on: false }).expect(204);
      expect((await link(other.token)).body).toEqual({ linked: false });
      expect(await loginOf()).toEqual(login);

      time += ALERT_AFTER_MS;
      const alerts = await request(server)
        .get('/chat/alerts')
        .set('Authorization', `Bearer ${await alertToken()}`);
      expect(alerts.body.sites[0].rooms).toMatchObject([{ login }, { login }]);
    });

    it('관리자에게 구글·깃허브의 번호와 이메일은 주지 않는다', async () => {
      const { roomId, token } = await answered({ isLinked: false });
      await linkGoogle(token, EMAIL);
      const session = await manager();
      const list = await get('/chat/manage/rooms', session);
      const thread = await get(`/chat/manage/rooms/${roomId}/messages`, session);
      expect(list.body.rooms).toMatchObject([{ login: { provider: 'google' } }]);
      expect(JSON.stringify([list.body, thread.body])).not.toMatch(/google:|visitor@|"mail/);
    });

    it('인증 서버의 알림 토큰만 받는다', async () => {
      const { token } = await answered();
      for (const other of ['', token, await issuer.sign(), await manager()]) {
        const auth = { Authorization: `Bearer ${other}` };
        await request(server).get('/chat/alerts/replies').set(auth).expect(401);
        await request(server).post('/chat/alerts/replies/sent').set(auth).send({}).expect(401);
      }
    });
  });

  it('채팅이 연결되어 있어도 서버가 제때 꺼진다', async () => {
    const { token } = await open();
    const socket = await visit(token);
    const silent = await dial('/chat/room/socket');

    hub.closeAll();
    const code = await shutdownGracefully({ server, cleanups: [], timeoutMs: 3000 });

    expect(code).toBe(0);
    expect(await socket.closed).toBe(CLOSE.restarting);
    expect(await silent.closed).toBe(CLOSE.restarting);
  });

  it('설정이 없으면 주소가 없다(404)', async () => {
    const off = createApp({
      validateToken: issuer.validateToken,
      allowedOrigins: [ORIGIN],
    }).callback();

    await request(off).post('/chat/rooms').set('Origin', ORIGIN).send({}).expect(404);
  });
});
