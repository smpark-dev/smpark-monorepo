import { MongoServerError } from 'mongodb';

import type { Collection, Db } from 'mongodb';

export type ChatSide = 'visitor' | 'manager';

/**
 * 로그인한 방문자를 관리자에게 보여 줄 때 쓰는 것. smpark 계정은 아이디가 이름이지만,
 * 구글·깃허브의 번호는 봐도 누구인지 알 수 없어 어디로 로그인했는지만 준다
 */
export type VisitorLogin = { provider: 'smpark'; id: string } | { provider: 'google' | 'github' };

// 방문자 한 사람의 대화방. 메시지는 따로 둔다(한 문서에 쌓으면 16MB에서 저장이 멈춘다)
export type ChatRoom = {
  id: string;
  // 어느 사이트의 방인지. 관리자의 조회와 변경에는 언제나 이 값이 조건으로 들어간다
  clientId: string;
  // 방문자를 부르는 번호("방문자 4821"). 신원 확인에는 쓰지 않는다
  number: number;
  // 로그인한 적이 있는 방에만 있다
  login?: VisitorLogin;
  blocked: boolean;
  createdAt: Date;
  lastMessageAt: Date;
  lastText: string;
  lastFrom: ChatSide;
  // 마지막으로 보낸 글이 있던 화면의 주소
  page: string;
  lastSeq: number;
  // 저마다 어디까지 읽었는지
  visitorReadSeq: number;
  managerReadSeq: number;
  // 관리자가 여기까지는 답하지 않아도 된다고 표시했다
  doneSeq: number;
  // 메일로 여기까지 알렸다. 관리자가 볼 때까지 다시 알리지 않는다
  alertedSeq: number;
};

// 답이 오면 메일로 알리는지(on), 방문자가 그만 받겠다고 했는지(off). 로그인한 적이 없는 방에는 없다
export type ReplyMail = 'on' | 'off';
// 방문자 자신의 토큰으로 찾았을 때만 mail이 나온다. 관리자에게 주는 방(ChatRoom)에는 없다
export type VisitorRoom = ChatRoom & { mail?: ReplyMail };

/** 로그인한 방문자. smpark 계정의 이메일은 인증 서버만 알아, 구글·깃허브로 로그인했을 때만 email이 있다 */
export type VisitorAccount = { account: string; email?: string };

// 답을 메일로 알려 줄 방문자
export type UnreadReply = Pick<ChatRoom, 'id' | 'clientId' | 'page' | 'lastSeq'> & VisitorAccount;

export type ChatMessage = {
  // 보낸 쪽이 만든 번호. 같은 글을 다시 보내도 한 번만 저장된다
  id: string;
  seq: number;
  from: ChatSide;
  text: string;
  sentAt: Date;
};

export type NewMessage = Omit<ChatMessage, 'seq'>;
export type MessageRange = { after?: number; before?: number; limit: number };

export interface ChatRepository {
  createRoom(room: ChatRoom, tokenHash: string, expiresAt: Date): Promise<void>;
  findRoom(clientId: string, roomId: string): Promise<ChatRoom | null>;
  findRoomByToken(tokenHash: string): Promise<VisitorRoom | null>;
  /** 관리자에게 보일 로그인. 답 메일을 받지 않겠다고 해도 남는다 */
  setLogin(roomId: string, login: VisitorLogin): Promise<void>;
  /** 답 메일을 보낼 계정을 적는다. 답 메일을 그만 받겠다고 한 방이면 적지 않는다(false) */
  setAccount(roomId: string, visitor: VisitorAccount): Promise<boolean>;
  /** 답 메일을 그만 받거나(계정과 이메일도 지운다) 다시 받게 한다. 다시 받으려면 계정을 새로 이어야 한다 */
  setMail(roomId: string, isOn: boolean): Promise<void>;
  /** 이 사이에 온 답을 방문자가 아직 보지 않았고, 알리지도 않은 방. 로그인한 방문자의 방만 */
  listUnreadReplies(from: Date, to: Date, limit: number): Promise<UnreadReply[]>;
  markReplyMailed(roomId: string, seq: number): Promise<void>;
  /** 최근에 말한 순서. 아직 한마디도 없는 방은 빠진다 */
  listRooms(clientId: string, limit: number): Promise<Array<ChatRoom & { unread: number }>>;
  /** 순번을 매겨 저장한다. 이미 저장한 글이면 그때의 것을 돌려준다(created: false) */
  addMessage(
    room: ChatRoom,
    message: NewMessage,
    page: string | undefined,
    expiresAt: Date,
  ): Promise<{ message: ChatMessage; created: boolean }>;
  listMessages(roomId: string, range: MessageRange): Promise<ChatMessage[]>;
  markRead(roomId: string, side: ChatSide, seq: number): Promise<void>;
  markDone(roomId: string, seq: number): Promise<void>;
  setBlocked(clientId: string, roomId: string, blocked: boolean): Promise<boolean>;
  /** 이 사이에 마지막으로 말했고, 관리자가 아직 보지 않았고, 알리지도 않은 방. 오래 기다린 순서 */
  listUnanswered(from: Date, to: Date, limit: number): Promise<ChatRoom[]>;
  markAlerted(roomId: string, seq: number): Promise<void>;
  saveSession(tokenHash: string, session: ManagerSession, expiresAt: Date): Promise<void>;
  findSession(tokenHash: string, now: Date): Promise<ManagerSession | null>;
  deleteSession(tokenHash: string): Promise<void>;
}

// version: 답하는 사람인지 확인했을 때의 등록 정보
export type ManagerSession = { clientId: string; sub: string; version?: string };

type RoomDocument = Omit<ChatRoom, 'id' | 'doneSeq' | 'alertedSeq'> & {
  _id: string;
  doneSeq?: number;
  alertedSeq?: number;
  email?: string;
  account?: string;
  // 답 메일을 그만 받겠다고 했다
  mailOff?: boolean;
  // 방문자에게 메일로 여기까지 알렸다. 방문자가 볼 때까지 다시 알리지 않는다
  mailedSeq?: number;
  tokenHash: string;
  expiresAt: Date;
};
type MessageDocument = ChatMessage & { roomId: string; expiresAt: Date };
type SessionDocument = ManagerSession & { _id: string; expiresAt: Date };
type Collections = {
  rooms: Collection<RoomDocument>;
  messages: Collection<MessageDocument>;
  sessions: Collection<SessionDocument>;
};

const DUPLICATE_KEY = 11000;
// 한 방에서 이만큼 연달아 순번이 겹치는 일은 없다. 끝없이 도는 것만 막는다
const MAX_SEQ_ATTEMPTS = 50;

const toRoom = ({
  _id,
  tokenHash: _token,
  expiresAt: _expires,
  email: _email,
  account: _account,
  mailOff: _off,
  mailedSeq: _mailed,
  ...room
}: RoomDocument): ChatRoom => ({
  id: _id,
  ...room,
  // 이 칸이 생기기 전에 만든 방에는 없다
  doneSeq: room.doneSeq ?? 0,
  alertedSeq: room.alertedSeq ?? 0,
});
// 저장소에서만 쓰는 칸은 밖으로 내보내지 않는다
const PUBLIC_MESSAGE = { projection: { _id: 0, roomId: 0, expiresAt: 0 } } as const;

/** MongoDB 구현. 처음 쓸 때 인덱스를 만든다 */
export const createMongoChatRepository = (db: Db): ChatRepository => {
  let ready: Promise<Collections> | undefined;

  const prepare = async (): Promise<Collections> => {
    const rooms = db.collection<RoomDocument>('chat_rooms');
    const messages = db.collection<MessageDocument>('chat_messages');
    const sessions = db.collection<SessionDocument>('chat_sessions');
    const expire = { expireAfterSeconds: 0 };
    await Promise.all([
      rooms.createIndex({ tokenHash: 1 }, { unique: true }),
      rooms.createIndex({ clientId: 1, lastMessageAt: -1 }),
      rooms.createIndex({ lastMessageAt: 1 }),
      // 기한이 지나면 DB가 알아서 지운다
      rooms.createIndex({ expiresAt: 1 }, expire),
      messages.createIndex({ roomId: 1, seq: 1 }, { unique: true, name: 'chat_room_seq' }),
      messages.createIndex({ roomId: 1, id: 1 }, { unique: true, name: 'chat_room_message' }),
      messages.createIndex({ expiresAt: 1 }, expire),
      sessions.createIndex({ expiresAt: 1 }, expire),
    ]);
    return { rooms, messages, sessions };
  };

  const collections = () => {
    // 실패하면 저장하지 않아 다음 요청 때 다시 시도한다
    ready ??= prepare().catch((error) => {
      ready = undefined;
      throw error;
    });
    return ready;
  };

  return {
    async createRoom({ id, ...room }, tokenHash, expiresAt) {
      const { rooms } = await collections();
      await rooms.insertOne({ _id: id, ...room, tokenHash, expiresAt });
    },

    async findRoom(clientId, roomId) {
      const { rooms } = await collections();
      const room = await rooms.findOne({ _id: roomId, clientId });
      return room && toRoom(room);
    },

    async findRoomByToken(tokenHash) {
      const { rooms } = await collections();
      const room = await rooms.findOne({ tokenHash });
      if (!room) return null;
      const mail = room.mailOff ? 'off' : room.account && 'on';
      return { ...toRoom(room), ...(mail && { mail }) };
    },

    async setMail(roomId, isOn) {
      const { rooms } = await collections();
      await rooms.updateOne(
        { _id: roomId },
        isOn
          ? { $unset: { mailOff: '' } }
          : { $set: { mailOff: true }, $unset: { account: '', email: '' } },
      );
    },

    async setLogin(roomId, login) {
      const { rooms } = await collections();
      await rooms.updateOne({ _id: roomId }, { $set: { login } });
    },

    async setAccount(roomId, { account, email }) {
      const { rooms } = await collections();
      const { matchedCount } = await rooms.updateOne(
        { _id: roomId, mailOff: { $ne: true } },
        // 다른 계정으로 바꿔 로그인했으면 앞 사람의 이메일이 남지 않게 한다
        email ? { $set: { account, email } } : { $set: { account }, $unset: { email: '' } },
      );
      return matchedCount === 1;
    },

    async listUnreadReplies(from, to, limit) {
      const { rooms } = await collections();
      const found = await rooms
        .find({
          lastMessageAt: { $gt: from, $lte: to },
          lastFrom: 'manager',
          blocked: false,
          account: { $exists: true },
          $expr: {
            $and: [
              { $gt: ['$lastSeq', '$visitorReadSeq'] },
              { $lte: [{ $ifNull: ['$mailedSeq', 0] }, '$visitorReadSeq'] },
            ],
          },
        })
        .sort({ lastMessageAt: 1 })
        .limit(limit)
        .toArray();
      return found.map(({ _id, clientId, page, lastSeq, email, account = '' }) => ({
        id: _id,
        clientId,
        page,
        lastSeq,
        email,
        account,
      }));
    },

    async markReplyMailed(roomId, seq) {
      const { rooms } = await collections();
      await rooms.updateOne({ _id: roomId }, { $max: { mailedSeq: seq } });
    },

    async listRooms(clientId, limit) {
      const { rooms, messages } = await collections();
      const found = await rooms
        .find({ clientId, lastSeq: { $gt: 0 } })
        .sort({ lastMessageAt: -1 })
        .limit(limit)
        .toArray();
      const behind = found.filter((room) => room.lastSeq > room.managerReadSeq);
      // 방마다 따로 묻지 않고 한 번에 센다
      const counts = behind.length
        ? await messages
            .aggregate<{ _id: string; unread: number }>([
              {
                $match: {
                  from: 'visitor',
                  $or: behind.map(({ _id: roomId, managerReadSeq }) => ({
                    roomId,
                    seq: { $gt: managerReadSeq },
                  })),
                },
              },
              { $group: { _id: '$roomId', unread: { $sum: 1 } } },
            ])
            .toArray()
        : [];
      const unreadOf = new Map(counts.map(({ _id, unread }) => [_id, unread]));
      return found.map(toRoom).map((room) => ({ ...room, unread: unreadOf.get(room.id) ?? 0 }));
    },

    /**
     * 순번은 "지금 가장 큰 번호 + 1"로 넣어 보고, 누가 먼저 넣었으면(유일 인덱스가 막는다) 다시 센다.
     * 번호부터 받아 두고 나중에 저장하면 5번이 4번보다 먼저 보이는 순간이 생기고,
     * "4번 다음부터 주세요"라고 묻는 기기는 늦게 나타난 4번을 영영 받지 못한다.
     */
    async addMessage(room, message, page, expiresAt) {
      const { rooms, messages } = await collections();
      for (let attempt = 0; attempt < MAX_SEQ_ATTEMPTS; attempt += 1) {
        const last = await messages.findOne(
          { roomId: room.id },
          { sort: { seq: -1 }, projection: { seq: 1 } },
        );
        const seq = Math.max(last?.seq ?? 0, room.lastSeq) + 1;
        try {
          await messages.insertOne({ ...message, seq, roomId: room.id, expiresAt });
        } catch (error) {
          if (!(error instanceof MongoServerError) || error.code !== DUPLICATE_KEY) throw error;
          const saved = await messages.findOne({ roomId: room.id, id: message.id }, PUBLIC_MESSAGE);
          if (saved) return { message: saved, created: false };
          continue;
        }
        // 동시에 온 뒤 번호가 먼저 적었으면 목록의 마지막 말을 되돌리지 않는다
        await rooms.updateOne(
          { _id: room.id, lastSeq: { $lt: seq } },
          {
            $set: {
              lastSeq: seq,
              lastText: message.text,
              lastFrom: message.from,
              lastMessageAt: message.sentAt,
              expiresAt,
              ...(page !== undefined && { page }),
            },
          },
        );
        return { message: { ...message, seq }, created: true };
      }
      throw new Error('Could not assign a message number');
    },

    async listMessages(roomId, { after, before, limit }) {
      const { messages } = await collections();
      if (after !== undefined) {
        return messages
          .find({ roomId, seq: { $gt: after } }, PUBLIC_MESSAGE)
          .sort({ seq: 1 })
          .limit(limit)
          .toArray();
      }
      const newest = await messages
        .find({ roomId, ...(before !== undefined && { seq: { $lt: before } }) }, PUBLIC_MESSAGE)
        .sort({ seq: -1 })
        .limit(limit)
        .toArray();
      return newest.reverse();
    },

    async markRead(roomId, side, seq) {
      const { rooms } = await collections();
      // $max: 늦게 도착한 옛 요청이 읽은 자리를 되돌리지 못한다
      await rooms.updateOne(
        { _id: roomId },
        { $max: side === 'visitor' ? { visitorReadSeq: seq } : { managerReadSeq: seq } },
      );
    },

    async markDone(roomId, seq) {
      const { rooms } = await collections();
      await rooms.updateOne({ _id: roomId }, { $max: { doneSeq: seq } });
    },

    async setBlocked(clientId, roomId, blocked) {
      const { rooms } = await collections();
      const { matchedCount } = await rooms.updateOne(
        { _id: roomId, clientId },
        { $set: { blocked } },
      );
      return matchedCount === 1;
    },

    async listUnanswered(from, to, limit) {
      const { rooms } = await collections();
      // 관리자가 보았거나 끝냈다고 적은 자리
      const handled = { $max: ['$managerReadSeq', '$doneSeq', 0] };
      const found = await rooms
        .find({
          lastMessageAt: { $gt: from, $lte: to },
          lastFrom: 'visitor',
          blocked: false,
          $expr: {
            $and: [
              { $gt: ['$lastSeq', handled] },
              { $lte: [{ $ifNull: ['$alertedSeq', 0] }, handled] },
            ],
          },
        })
        .sort({ lastMessageAt: 1 })
        .limit(limit)
        .toArray();
      return found.map(toRoom);
    },

    async markAlerted(roomId, seq) {
      const { rooms } = await collections();
      await rooms.updateOne({ _id: roomId }, { $max: { alertedSeq: seq } });
    },

    async saveSession(tokenHash, session, expiresAt) {
      const { sessions } = await collections();
      await sessions.insertOne({ _id: tokenHash, ...session, expiresAt });
    },

    async findSession(tokenHash, now) {
      const { sessions } = await collections();
      // DB는 1분쯤 늦게 지우므로 기한은 여기서도 확인한다
      const found = await sessions.findOne({ _id: tokenHash, expiresAt: { $gt: now } });
      return found && { clientId: found.clientId, sub: found.sub, version: found.version };
    },

    async deleteSession(tokenHash) {
      const { sessions } = await collections();
      await sessions.deleteOne({ _id: tokenHash });
    },
  };
};
