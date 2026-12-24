import { createHash, randomBytes, randomInt, randomUUID } from 'crypto';
import { isDeepStrictEqual } from 'util';

import { ApiError } from '@errors/ApiError';

import { roomChannel, siteChannel } from './chatHub';
import { createRateLimiter } from './rateLimiter';
import { SPACE_ISSUER } from './verifySpaceToken';

import type { ChatEvent, ChatHub } from './chatHub';
import type { ChatSites } from './chatSites';
import type { AccessTokenPayload } from './verifyAccessToken';
import type { ChatTicket } from './verifyChatTicket';
import type {
  ChatMessage,
  ChatRepository,
  ChatRoom,
  ChatSide,
  ManagerSession,
  VisitorLogin,
  VisitorRoom,
} from '@repositories/chatRepository';

export const MAX_TEXT_LENGTH = 1_000;
export const PAGE_SIZE = 30;
const MAX_ROOMS = 50;
const DAY = 24 * 60 * 60 * 1000;
// 마지막 말에서 90일이 지나면 지운다
export const KEEP_MS = 90 * DAY;
const SESSION_MS = 60 * 60 * 1000;
// 서버가 없는 사이트는 토큰을 새로 받아다 줄 곳이 없어, 다시 로그인할 때까지 쓴다
export const LOGIN_SESSION_MS = 7 * DAY;
// 방문자가 말을 멈추고 이만큼 지나도 관리자가 보지 않으면 메일로 알린다. 보고 있었다면 그사이에 읽는다
export const ALERT_AFTER_MS = 3 * 60 * 1000;
// 메일을 계속 보내지 못하더라도 이만큼 지난 대화는 포기한다. 끝없이 다시 보내지 않게 한다
export const ALERT_UNTIL_MS = 60 * 60 * 1000;
const MAX_ALERTS = 100;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const PAGE = /^\/[^\s?#]{0,200}$/;
// 사이트의 서버가 준 값이지만 메일 주소로 쓰므로 모양을 확인한다. 쉼표나 줄바꿈으로 받는 사람을 늘리지 못한다
const EMAIL =
  /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const MAX_EMAIL_LENGTH = 254;
const SEQ = /^\d{1,9}$/;

const invalid = (message: string) => new ApiError(400, 'invalid_request', message);
const unauthorized = () => new ApiError(401, 'invalid_token', 'Invalid or expired token');
const noRoom = () => new ApiError(404, 'not_found', 'Room not found');

// DB가 새어 나가도 토큰으로 쓸 수 없게 해시만 저장한다(값이 길고 무작위라 소금은 필요 없다)
const hash = (token: string) => createHash('sha256').update(token).digest('hex');
const newToken = () => randomBytes(32).toString('base64url');

const asObject = (body: unknown): Record<string, unknown> => {
  if (typeof body !== 'object' || body === null) throw invalid('Body must be an object');
  return body as Record<string, unknown>;
};

const parsePage = (page: unknown): string | undefined => {
  if (page === undefined) return undefined;
  if (typeof page !== 'string' || !PAGE.test(page)) throw invalid('Invalid page');
  return page;
};

const parseMessage = (body: unknown) => {
  const { id, text, page } = asObject(body);
  if (typeof id !== 'string' || !UUID.test(id)) throw invalid('id must be a UUID');
  if (typeof text !== 'string' || text.trim() === '') throw invalid('text is required');
  if (text.length > MAX_TEXT_LENGTH) throw invalid('text is too long');
  return { id, text: text.trim(), page: parsePage(page) };
};

// 로그인한 곳이 확인한 이메일. 없거나 메일 주소로 쓸 수 없으면 undefined
const mailable = (email: unknown): string | undefined =>
  typeof email === 'string' && email.length <= MAX_EMAIL_LENGTH && EMAIL.test(email)
    ? email
    : undefined;

// 구글·깃허브의 번호("google:123")는 관리자에게 주지 않는다
const loginOf = ({ iss, sub }: AccessTokenPayload): VisitorLogin =>
  iss === SPACE_ISSUER
    ? { provider: sub.startsWith('google:') ? 'google' : 'github' }
    : { provider: 'smpark', id: sub };

// 메일로 알린 방들
const parseAlerted = (rooms: unknown) => {
  if (!Array.isArray(rooms) || rooms.length > MAX_ALERTS) throw invalid('Invalid rooms');
  return rooms.map((room) => {
    const { id, seq } = asObject(room);
    if (typeof id !== 'string' || !Number.isInteger(seq)) throw invalid('Invalid rooms');
    return { id, seq: Number(seq) };
  });
};

const parseSeq = (value: unknown, name: string): number | undefined => {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !SEQ.test(value)) throw invalid(`Invalid ${name}`);
  return Number(value);
};

type ChatServiceDeps = {
  repository: ChatRepository;
  hub: ChatHub;
  sites: ChatSites;
  // 서버가 없는 사이트의 관리자가 로그인하러 갈 주소와, 받아 온 표를 확인하는 함수
  login: {
    url: string;
    verifyTicket: (ticket: string, codeVerifier: string) => Promise<ChatTicket>;
  };
  // 알림을 묻는 것이 인증 서버인지 확인한다. 아니면 던진다
  verifyAlert: (token: string) => Promise<void>;
  now?: () => Date;
};

/**
 * 상담 채팅의 규칙. 방문자는 자기 방 하나만, 관리자는 자기 사이트의 방만 다룬다.
 * 누구인지는 요청에 적힌 아이디가 아니라 서버가 준 토큰으로만 정한다.
 */
export const createChatService = ({
  repository,
  hub,
  sites,
  login,
  verifyAlert,
  now = () => new Date(),
}: ChatServiceDeps) => {
  const clock = () => now().getTime();
  const limitRooms = createRateLimiter({ max: 5, windowMs: 60 * 60 * 1000 }, clock);
  const limitLogins = createRateLimiter({ max: 10, windowMs: 60_000 }, clock);
  const limitMessages = createRateLimiter({ max: 10, windowMs: 10_000 }, clock);
  const limitMails = createRateLimiter({ max: 10, windowMs: 60_000 }, clock);
  const limitConnections = createRateLimiter({ max: 30, windowMs: 60_000 }, clock);
  const later = (ms: number) => new Date(clock() + ms);

  // 다른 사이트가 번호를 가져다 붙이지 못하게 한다. 브라우저 밖의 요청은 꾸밀 수 있어 횟수 제한을 함께 둔다
  const checkOrigin = async (clientId: unknown, origin: string) => {
    const site = await sites.find(clientId);
    if (!site || !site.origins.includes(origin)) {
      throw new ApiError(403, 'origin_not_allowed', 'This site cannot use the chat');
    }
    return site;
  };

  const checkAlert = (token: string) =>
    verifyAlert(token).catch(() => {
      throw unauthorized();
    });

  const publish = (room: ChatRoom, event: ChatEvent) => {
    hub.publish(roomChannel(room.id), event);
    hub.publish(siteChannel(room.clientId), event);
  };

  const send = async (room: ChatRoom, from: ChatSide, body: unknown): Promise<ChatMessage> => {
    const { id, text, page } = parseMessage(body);
    const { message, created } = await repository.addMessage(
      room,
      { id, text, from, sentAt: now() },
      from === 'visitor' ? page : undefined,
      later(KEEP_MS),
    );
    // 답을 못 받아 다시 보낸 글은 처음의 것을 돌려주기만 한다
    if (created) publish(room, { type: 'message', roomId: room.id, message });
    return message;
  };

  // 아직 없는 글까지 읽었거나 끝냈다고 적지 못하게 한다
  const existingSeq = (room: ChatRoom, body: unknown): number => {
    const { seq } = asObject(body);
    if (typeof seq !== 'number' || !Number.isInteger(seq) || seq < 1) throw invalid('Invalid seq');
    return Math.min(seq, room.lastSeq);
  };

  const read = async (room: ChatRoom, side: ChatSide, body: unknown): Promise<void> => {
    const upTo = existingSeq(room, body);
    if (upTo <= (side === 'visitor' ? room.visitorReadSeq : room.managerReadSeq)) return;
    await repository.markRead(room.id, side, upTo);
    publish(room, { type: 'read', roomId: room.id, side, seq: upTo });
  };

  const messages = async (room: ChatRoom, query: Record<string, unknown>) => ({
    messages: await repository.listMessages(room.id, {
      after: parseSeq(query.after, 'after'),
      before: parseSeq(query.before, 'before'),
      limit: PAGE_SIZE,
    }),
    visitorReadSeq: room.visitorReadSeq,
    managerReadSeq: room.managerReadSeq,
  });

  const saveSession = async (session: ManagerSession, ms: number) => {
    const token = newToken();
    await repository.saveSession(hash(token), session, later(ms));
    return { token, expiresIn: ms / 1000 };
  };

  const roomOf = async ({ clientId }: ManagerSession, roomId: unknown): Promise<ChatRoom> => {
    // 객체가 그대로 DB 조건에 들어가지 않게 글자인지 먼저 본다
    const room = typeof roomId === 'string' ? await repository.findRoom(clientId, roomId) : null;
    if (!room) throw noRoom();
    return room;
  };

  return {
    limitConnections,

    /** 방문자의 방을 만들고, 그 방의 주인임을 증명할 토큰을 준다. 토큰은 이때 한 번만 보인다 */
    async openRoom(body: unknown, origin: string, address: string) {
      const { clientId, page } = asObject(body);
      const path = parsePage(page) ?? '/';
      // 아무 번호나 보내 인증 서버에 계속 묻게 하지 못하도록 먼저 센다
      limitRooms(address);
      const site = await checkOrigin(clientId, origin);
      const token = newToken();
      const createdAt = now();
      const room: ChatRoom = {
        id: randomUUID(),
        clientId: site.clientId,
        number: randomInt(1000, 10_000),
        blocked: false,
        createdAt,
        lastMessageAt: createdAt,
        lastText: '',
        lastFrom: 'visitor',
        page: path,
        lastSeq: 0,
        visitorReadSeq: 0,
        managerReadSeq: 0,
        doneSeq: 0,
        alertedSeq: 0,
      };
      // 말을 걸지 않은 방은 하루 뒤에 지운다. 첫 말을 보내면 90일로 늘어난다
      await repository.createRoom(room, hash(token), later(DAY));
      return { roomId: room.id, token };
    },

    async visitorRoom(token: string, origin: string): Promise<VisitorRoom> {
      const room = token ? await repository.findRoomByToken(hash(token)) : null;
      if (!room) throw unauthorized();
      await checkOrigin(room.clientId, origin);
      return room;
    },

    async sendAsVisitor(room: ChatRoom, body: unknown) {
      if (room.blocked) throw new ApiError(403, 'blocked', 'This room is blocked');
      limitMessages(room.id);
      return send(room, 'visitor', body);
    },
    readAsVisitor: (room: ChatRoom, body: unknown) => read(room, 'visitor', body),
    async messagesAsVisitor(room: VisitorRoom, query: Record<string, unknown>) {
      return {
        ...(await messages(room, query)),
        mail: room.mail,
      };
    },
    /**
     * 로그인한 방문자의 방임을 적는다. 관리자에게 번호 대신 아이디가 보이고, 답이 오면 메일로 알린다.
     * 사이트의 서버가 부른다.
     * 방의 토큰(내 대화라는 증거)과 로그인의 증거가 모두 있어야 한다. 브라우저가 적은 주소는 받지 않는다.
     * - smpark: 아이디만 적는다. 가입할 때 인증한 이메일은 인증 서버가 찾는다
     * - 구글·깃허브: 인증 서버에 없는 사람이라, space가 증명서에 적은 이메일을 함께 적는다
     */
    async linkAccount(visitor: AccessTokenPayload, body: unknown) {
      const { roomToken } = asObject(body);
      if (typeof roomToken !== 'string') throw invalid('roomToken is required');
      const room = await repository.findRoomByToken(hash(roomToken));
      if (!room || room.clientId !== visitor.client_id) throw noRoom();
      const isExternal = visitor.iss === SPACE_ISSUER;
      const email = isExternal ? mailable(visitor.email) : undefined;
      if (room.blocked) return { linked: false };
      // 연결할 때마다 부르므로, 바뀌었을 때만 적고 알린다
      const login = loginOf(visitor);
      if (!isDeepStrictEqual(room.login, login)) {
        await repository.setLogin(room.id, login);
        hub.publish(siteChannel(room.clientId), { type: 'login', roomId: room.id, login });
      }
      if (isExternal && !email) return { linked: false };
      return { linked: await repository.setAccount(room.id, { account: visitor.sub, email }) };
    },
    /** 답이 왔다는 메일을 그만 받거나 다시 받는다 */
    async setMail(room: VisitorRoom, body: unknown) {
      if (room.blocked) throw new ApiError(403, 'blocked', 'This room is blocked');
      const { on } = asObject(body);
      if (typeof on !== 'boolean') throw invalid('on must be a boolean');
      limitMails(room.id);
      await repository.setMail(room.id, on);
    },

    /**
     * 관리자로 등록된 계정에게 채팅만 할 수 있는 한 시간짜리 토큰을 준다.
     * 브라우저가 채팅 서버와 바로 이어지려면 토큰이 필요한데, access 토큰을 브라우저에 주지 않기 위해서다.
     */
    async openManagerSession(
      { client_id: clientId, sub }: AccessTokenPayload,
      accessToken: string,
    ) {
      const site = await sites.find(clientId);
      if (!site || !(await sites.isManager(site, sub, accessToken))) {
        throw new ApiError(403, 'insufficient_scope', 'This account does not manage the chat');
      }
      return saveSession({ clientId: site.clientId, sub, version: site.version }, SESSION_MS);
    },

    /** 로그인하러 갈 주소. 값이 맞는지는 인증 서버가 본다 */
    loginUrl(query: Record<string, unknown>) {
      const url = new URL('/oauth/chat/login', login.url);
      ['client_id', 'return_url', 'code_challenge'].forEach((name) => {
        const value = query[name];
        if (typeof value === 'string') url.searchParams.set(name, value);
      });
      return url.href;
    },

    /** 로그인하고 받아 온 표를 채팅 토큰으로 바꾼다. 관리자인지는 표를 준 인증 서버가 이미 확인했다 */
    async openLoginSession(body: unknown, origin: string, address: string) {
      limitLogins(address);
      const { ticket, codeVerifier } = asObject(body);
      if (typeof ticket !== 'string' || typeof codeVerifier !== 'string') {
        throw invalid('ticket and codeVerifier are required');
      }
      const verified = await login.verifyTicket(ticket, codeVerifier).catch(() => {
        throw unauthorized();
      });
      const site = await sites.findVersion(verified.clientId, verified.version);
      if (!site) throw unauthorized();
      await checkOrigin(site.clientId, origin);
      return saveSession(verified, LOGIN_SESSION_MS);
    },

    async closeSession(token: string) {
      await repository.deleteSession(hash(token));
    },

    async managerSession(token: string, origin: string): Promise<ManagerSession> {
      const session = token ? await repository.findSession(hash(token), now()) : null;
      if (!session) throw unauthorized();
      const site = await checkOrigin(session.clientId, origin);
      // 등록이 바뀌었으면 남은 시간과 상관없이 막는다. 아직 답하는 사람이면 화면이 새 토큰을 받아 이어 간다
      if (!sites.stillManager(site, session.sub, session.version)) throw unauthorized();
      return session;
    },

    async rooms({ clientId }: ManagerSession) {
      return { rooms: await repository.listRooms(clientId, MAX_ROOMS) };
    },

    /**
     * 메일로 알릴 대화. 메일 주소는 인증 서버만 알아서, 인증 서버가 와서 묻고 보낸다.
     * 글의 내용은 주지 않는다. 메일함에 남의 말이 남지 않게 하려는 것이다.
     */
    async alerts(token: string) {
      await checkAlert(token);
      const rooms = await repository.listUnanswered(
        later(-ALERT_UNTIL_MS),
        later(-ALERT_AFTER_MS),
        MAX_ALERTS,
      );
      const byClient = Map.groupBy(rooms, ({ clientId }) => clientId);
      return {
        sites: [...byClient].map(([clientId, found]) => ({
          client_id: clientId,
          managers: sites.fixedManagers(clientId),
          rooms: found.map(({ id, number, login, lastSeq }) => ({
            id,
            number,
            login,
            seq: lastSeq,
          })),
        })),
      };
    },
    /** 메일이 나간 뒤에 부른다. 먼저 적으면 보내지 못했을 때 아무도 모르게 된다 */
    async markAlerted(token: string, body: unknown) {
      await checkAlert(token);
      const rooms = parseAlerted(asObject(body).rooms);
      await Promise.all(rooms.map(({ id, seq }) => repository.markAlerted(id, seq)));
    },
    /** 로그인한 방문자가 아직 보지 않은 답. 관리자의 알림과 같은 시간을 기다린다 */
    async replies(token: string) {
      await checkAlert(token);
      const rooms = await repository.listUnreadReplies(
        later(-ALERT_UNTIL_MS),
        later(-ALERT_AFTER_MS),
        MAX_ALERTS,
      );
      return {
        rooms: rooms.map(({ id, clientId, email, account, page, lastSeq }) => ({
          id,
          client_id: clientId,
          email,
          account,
          page,
          seq: lastSeq,
        })),
      };
    },
    async markReplied(token: string, body: unknown) {
      await checkAlert(token);
      const rooms = parseAlerted(asObject(body).rooms);
      await Promise.all(rooms.map(({ id, seq }) => repository.markReplyMailed(id, seq)));
    },
    async messagesAsManager(
      session: ManagerSession,
      roomId: string,
      query: Record<string, unknown>,
    ) {
      return messages(await roomOf(session, roomId), query);
    },
    async sendAsManager(session: ManagerSession, roomId: unknown, body: unknown) {
      return send(await roomOf(session, roomId), 'manager', body);
    },
    async readAsManager(session: ManagerSession, roomId: unknown, body: unknown) {
      await read(await roomOf(session, roomId), 'manager', body);
    },
    /**
     * 답하지 않고 끝낸다. 방을 닫는 것이 아니라 "어디까지 처리했는지"만 적는다.
     * 그래서 누르는 사이에 온 새 글까지 끝난 것이 되지 않고, 방문자는 언제든 이어서 말할 수 있다.
     */
    async finish(session: ManagerSession, roomId: string, body: unknown) {
      const room = await roomOf(session, roomId);
      await repository.markDone(room.id, existingSeq(room, body));
    },
    async block({ clientId }: ManagerSession, roomId: string, body: unknown) {
      const { blocked } = asObject(body);
      if (typeof blocked !== 'boolean') throw invalid('blocked must be a boolean');
      if (!(await repository.setBlocked(clientId, roomId, blocked))) throw noRoom();
    },
  };
};

export type ChatService = ReturnType<typeof createChatService>;
