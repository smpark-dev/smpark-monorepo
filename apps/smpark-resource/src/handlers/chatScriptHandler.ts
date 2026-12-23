import { createHash } from 'node:crypto';

import type Koa from 'koa';

// 다른 사이트에 붙는 채팅(libs/smpark-chat을 묶은 파일). chatService.js를 사이트가 <script>로 부르고,
// chatManager.js는 답하는 사람일 때만 chatService.js가 이어서 부른다
export const CHAT_SCRIPTS = ['chatService.js', 'chatManager.js'] as const;
export type ChatScripts = Record<(typeof CHAT_SCRIPTS)[number], Buffer>;

/**
 * GET /smpChat/v1/<파일>. 누구나 받을 수 있는 파일이다. 말을 걸 수 있는 사이트인지는 방을 만들 때 Origin으로,
 * 답할 수 있는 사람인지는 대화를 줄 때 토큰으로 확인한다.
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
    // import()로 부르는 파일은 이 허락이 있어야 다른 사이트에서 실행된다. 비밀이 없는 파일이라 모두에게 연다
    ctx.set('Access-Control-Allow-Origin', '*');
    ctx.status = 200;
    if (ctx.fresh) {
      ctx.status = 304;
      return;
    }
    ctx.body = source;
  };
};
