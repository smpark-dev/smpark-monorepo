import { PassThrough } from 'stream';

import { ApiError } from '@errors/ApiError';

import type { ChatHub } from '@services/chatHub';
import type Koa from 'koa';

// 중간의 Cloudflare는 100초쯤 조용하면 연결을 끊는다. 그보다 자주 아무 뜻 없는 줄을 보낸다
const HEARTBEAT_MS = 25_000;
// 가끔 끊어 다시 연결하게 한다. 그때 토큰을 새로 확인하므로, 기한이 지난 사람이 계속 듣지 못한다
const MAX_AGE_MS = 30 * 60 * 1000;
// 한 사람이 탭을 여러 개 열 수 있지만 끝없이 열지는 못하게 한다
export const MAX_STREAMS = 5;
// 받는 쪽이 느려 이만큼 밀리면 끊는다. 다시 연결하면서 놓친 것을 받아 간다
const MAX_BUFFERED_BYTES = 256 * 1024;

/** 새 소식을 서버가 계속 써 내려가는 응답(SSE). 연결이 끊기면 뒷정리까지 한다 */
export const openChatStream = (ctx: Koa.Context, hub: ChatHub, channel: string): void => {
  if (hub.isClosed()) throw new ApiError(503, 'server_error', 'Server is restarting');
  if (hub.count(channel) >= MAX_STREAMS) {
    throw new ApiError(429, 'too_many_requests', 'Too many connections');
  }
  const stream = new PassThrough({ highWaterMark: MAX_BUFFERED_BYTES });
  const write = (text: string) => {
    if (!stream.writableEnded && !stream.write(text)) stream.destroy();
  };
  const unsubscribe = hub.subscribe(channel, {
    send: (event) => write(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`),
    close: () => stream.end(),
  });
  const heartbeat = setInterval(() => write(': \n\n'), HEARTBEAT_MS);
  const maxAge = setTimeout(() => stream.end(), MAX_AGE_MS);
  stream.once('close', () => {
    clearInterval(heartbeat);
    clearTimeout(maxAge);
    unsubscribe();
  });

  ctx.set({
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'private, no-store',
  });
  // 이제부터 듣고 있다는 신호. 받는 쪽은 이것을 받은 뒤에 놓친 글을 물어야 빈틈이 없다
  write('event: ready\ndata: {}\n\n');
  ctx.body = stream;
};
