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
    // 붙인 사이트는 주소를 바꾸지 않으므로, 부를 때마다 바뀌었는지 묻게 한다(그대로면 내용 없이 304).
    // private: 중간의 CDN(Cloudflare)은 저장하지 않는다. 저장하게 두면 옛 파일을 먼저 주거나
    // 브라우저가 기억하는 시간을 늘려서, 고친 뒤에도 옛 화면이 몇 시간씩 보인다
    ctx.set('Cache-Control', 'private, no-cache');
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
