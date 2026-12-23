import { createHash } from 'node:crypto';

import type Koa from 'koa';

/**
 * GET /smpChat/v1/chatService.js: 다른 사이트가 <script>로 부르는 방문자 채팅창(libs/smpark-chat).
 * 누구나 받을 수 있는 파일이다. 말을 걸 수 있는 사이트인지는 방을 만들 때 Origin으로 확인한다.
 */
export const createChatScriptHandler = (source: Buffer) => {
  const etag = createHash('sha256').update(source).digest('base64url').slice(0, 27);
  return (ctx: Koa.Context) => {
    ctx.type = 'text/javascript; charset=utf-8';
    ctx.etag = etag;
    // 붙인 사이트는 주소를 바꾸지 않는다. 고친 것이 5분 안에 퍼지게 하고, 그 뒤에는 바뀌었는지만 묻는다
    ctx.set('Cache-Control', 'public, max-age=300, stale-while-revalidate=86400');
    ctx.set('X-Content-Type-Options', 'nosniff');
    // 바깥 자원을 허락받게 하는 사이트(COEP)에서도 불러올 수 있게 한다
    ctx.set('Cross-Origin-Resource-Policy', 'cross-origin');
    ctx.status = 200;
    if (ctx.fresh) {
      ctx.status = 304;
      return;
    }
    ctx.body = source;
  };
};
