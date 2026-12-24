import { WebSocket, WebSocketServer } from 'ws';

import { ApiError } from '@errors/ApiError';
import { roomChannel, siteChannel } from '@services/chatHub';

import { clientAddress } from './clientAddress';

import type { ChatMessage } from '@repositories/chatRepository';
import type { ChatEvent, ChatHub } from '@services/chatHub';
import type { ChatService } from '@services/chatService';
import type { IncomingMessage, Server } from 'http';
import type { Duplex } from 'stream';

// 한 사람이 탭을 여러 개 열 수 있지만 끝없이 열지는 못하게 한다
export const MAX_SOCKETS = 5;
// 앱이 쓰는 닫힘 번호(4000~4999). 앞 세 자리는 뜻이 같은 HTTP 상태 번호를 따랐다
export const CLOSE = {
  unauthorized: 4401,
  tooMany: 4429,
  restarting: 1001,
  tooFast: 1008,
} as const;

// 한글 1,000자(3,000바이트)와 함께 오는 칸을 담는 크기
const MAX_PAYLOAD_BYTES = 8 * 1024;
// 연결만 하고 누구인지 말하지 않는 손님을 오래 붙들고 있지 않는다
const AUTH_TIMEOUT_MS = 5_000;
// 중간의 Cloudflare는 100초쯤 조용하면 연결을 끊는다. 그보다 자주 살아 있는지 묻는다
const HEARTBEAT_MS = 25_000;
// 가끔 끊어 다시 연결하게 한다. 그때 토큰을 새로 확인하므로, 기한이 지난 사람이 계속 듣지 못한다
const MAX_AGE_MS = 30 * 60 * 1000;
// 받는 쪽이 느려 이만큼 밀리면 끊는다. 다시 연결하면서 놓친 것을 받아 간다
const MAX_BUFFERED_BYTES = 256 * 1024;
// 앞의 것을 처리하기 전에 쌓아 둘 수 있는 요청 수
const MAX_QUEUED = 20;
// 닫자고 했는데 답이 없으면 그냥 끊는다
const CLOSE_TIMEOUT_MS = 1_000;

type Input = Record<string, unknown>;
type Outgoing =
  | ChatEvent
  | { type: 'ready' }
  | { type: 'sent'; roomId: string; message: ChatMessage }
  | { type: 'error'; id?: string; error: string; retryAfter?: number };
type Session = {
  channel: string;
  send: (input: Input) => Promise<{ roomId: string; message: ChatMessage }>;
  read: (input: Input) => Promise<void>;
};
type Authenticate = (token: string, origin: string) => Promise<Session>;

const parse = (data: string): Input => {
  try {
    const value: unknown = JSON.parse(data);
    if (typeof value === 'object' && value !== null) return value as Input;
  } catch {
    // 아래에서 같은 오류로 답한다
  }
  throw new ApiError(400, 'invalid_request', 'Invalid JSON');
};

const refuse = (socket: Duplex, status: string) => {
  socket.end(`HTTP/1.1 ${status}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`);
};

/**
 * 채팅의 실시간 통로. 보내기·읽음·새 소식이 웹소켓 하나로 오간다.
 *
 * 1. 연결한 쪽이 먼저 { type: 'auth', token }을 보낸다. 브라우저의 WebSocket은 머리말을 붙일 수 없고,
 *    주소에 적으면 서버 기록에 토큰이 남기 때문이다
 * 2. 서버가 { type: 'ready' }로 답한다. 이때부터 새 소식이 온다. 놓친 글은 ready를 받은 다음 HTTP로 묻는다
 * 3. { type: 'send', id, text } → { type: 'sent' }, { type: 'read', seq }
 */
export const attachChatSocket = (server: Server, chat: ChatService, hub: ChatHub): void => {
  const sockets = new WebSocketServer({ noServer: true, maxPayload: MAX_PAYLOAD_BYTES });

  // 누구인지는 요청마다 다시 확인한다. 연결된 뒤에 막히거나 기한이 지난 것도 바로 걸린다
  const visitor: Authenticate = async (token, origin) => {
    const room = await chat.visitorRoom(token, origin);
    const current = () => chat.visitorRoom(token, origin);
    return {
      channel: roomChannel(room.id),
      send: async (input) => ({
        roomId: room.id,
        message: await chat.sendAsVisitor(await current(), input),
      }),
      read: async (input) => chat.readAsVisitor(await current(), input),
    };
  };
  const manager: Authenticate = async (token, origin) => {
    const { clientId } = await chat.managerSession(token, origin);
    const current = () => chat.managerSession(token, origin);
    return {
      channel: siteChannel(clientId),
      send: async (input) => {
        const message = await chat.sendAsManager(await current(), input.roomId, input);
        return { roomId: String(input.roomId), message };
      },
      read: async (input) => chat.readAsManager(await current(), input.roomId, input),
    };
  };
  const paths = new Map<string, Authenticate>([
    ['/chat/room/socket', visitor],
    ['/chat/manage/socket', manager],
  ]);

  const serve = (ws: WebSocket, origin: string, authenticate: Authenticate) => {
    let session: Session | undefined;
    let queued = 0;
    let work = Promise.resolve();
    let alive = true;

    const write = (message: Outgoing) => {
      if (ws.readyState !== WebSocket.OPEN) return;
      if (ws.bufferedAmount > MAX_BUFFERED_BYTES) {
        ws.terminate();
        return;
      }
      ws.send(JSON.stringify(message));
    };
    const close = (code: number) => {
      ws.close(code);
      setTimeout(() => ws.terminate(), CLOSE_TIMEOUT_MS).unref();
    };

    const authTimer = setTimeout(() => close(CLOSE.unauthorized), AUTH_TIMEOUT_MS);
    const ageTimer = setTimeout(() => close(CLOSE.restarting), MAX_AGE_MS);
    const heartbeat = setInterval(() => {
      // 지난번 물음에 답이 없었으면 상대가 사라진 것이다
      if (!alive) {
        ws.terminate();
        return;
      }
      alive = false;
      ws.ping();
    }, HEARTBEAT_MS);
    // 인증하기 전에도 서버가 꺼질 때 함께 닫히도록 처음부터 등록해 둔다
    const unwatch = hub.watchShutdown(() => close(CLOSE.restarting));
    let unsubscribe = () => undefined as void;

    const open = async (input: Input) => {
      if (input.type !== 'auth' || typeof input.token !== 'string') {
        throw new ApiError(401, 'invalid_token', 'Authenticate first');
      }
      const opened = await authenticate(input.token, origin);
      if (ws.readyState !== WebSocket.OPEN) return;
      if (hub.count(opened.channel) >= MAX_SOCKETS) {
        close(CLOSE.tooMany);
        return;
      }
      clearTimeout(authTimer);
      session = opened;
      unsubscribe = hub.subscribe(opened.channel, write);
      write({ type: 'ready' });
    };
    const handle = async (input: Input) => {
      if (!session) {
        await open(input);
      } else if (input.type === 'send') {
        write({ type: 'sent', ...(await session.send(input)) });
      } else if (input.type === 'read') {
        await session.read(input);
      } else {
        throw new ApiError(400, 'invalid_request', 'Unknown type');
      }
    };
    const fail = (error: unknown, id: unknown) => {
      const known = error instanceof ApiError ? error : undefined;
      if (!known) console.error('[resource] 채팅에서 처리하지 못한 오류:', error);
      const retryAfter = Number(known?.headers['Retry-After']);
      write({
        type: 'error',
        // 어느 글이 실패했는지 보낸 쪽이 알 수 있게 한다
        ...(typeof id === 'string' && { id: id.slice(0, 36) }),
        error: known?.code ?? 'server_error',
        ...(retryAfter > 0 && { retryAfter }),
      });
      if (known?.status === 401) close(CLOSE.unauthorized);
      // 서버 쪽 사정으로 확인하지 못한 것을 틀린 토큰이라고 하면, 화면이 토큰을 버려 대화를 잃는다
      else if (!session)
        close(!known || known.status >= 500 ? CLOSE.restarting : CLOSE.unauthorized);
    };

    ws.on('pong', () => {
      alive = true;
    });
    ws.on('message', (data) => {
      if (queued >= MAX_QUEUED) {
        close(CLOSE.tooFast);
        return;
      }
      queued += 1;
      // 보낸 차례대로 저장되게 하나씩 처리한다
      work = work.then(async () => {
        let input: Input = {};
        try {
          if (ws.readyState !== WebSocket.OPEN) return;
          input = parse(data.toString());
          await handle(input);
        } catch (error) {
          fail(error, input.id);
        } finally {
          queued -= 1;
        }
      });
    });
    // 너무 큰 글 같은 규칙 위반은 ws가 알아서 닫는다. 듣지 않으면 서버가 통째로 꺼진다
    ws.on('error', () => undefined);
    ws.on('close', () => {
      clearTimeout(authTimer);
      clearTimeout(ageTimer);
      clearInterval(heartbeat);
      unwatch();
      unsubscribe();
    });
  };

  server.on('upgrade', (req: IncomingMessage, socket: Duplex, head: Buffer) => {
    socket.on('error', () => socket.destroy());
    const origin = req.headers.origin ?? '';
    const authenticate = paths.get((req.url ?? '').split('?')[0]);
    if (!authenticate) return refuse(socket, '404 Not Found');
    if (hub.isClosed()) return refuse(socket, '503 Service Unavailable');
    // CORS는 웹소켓을 막아 주지 않는다. 어느 사이트에서 왔는지는 토큰을 받을 때 그 토큰의 사이트와 견준다
    try {
      chat.limitConnections(clientAddress(req));
    } catch {
      return refuse(socket, '429 Too Many Requests');
    }
    sockets.handleUpgrade(req, socket, head, (ws) => serve(ws, origin, authenticate));
  });
};
