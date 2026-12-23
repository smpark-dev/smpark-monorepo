import { ApiError } from '@errors/ApiError';

import type Koa from 'koa';

/**
 * 오류 응답을 한 곳에서 만든다. 응답 모양: { error, error_description }
 * - ApiError: 정해 둔 상태 코드와 코드 그대로
 * - 그 밖의 오류(예상 못 한 오류): 500. 내부 메시지는 응답에 넣지 않고 서버 로그에만 남긴다
 */
const errorHandler = async (ctx: Koa.Context, next: Koa.Next) => {
  try {
    await next();
  } catch (error) {
    if (error instanceof ApiError) {
      ctx.status = error.status;
      ctx.set(error.headers);
      ctx.body = { error: error.code, error_description: error.message };
      return;
    }
    console.error('[resource] 처리하지 못한 오류:', error);
    ctx.status = 500;
    ctx.body = { error: 'server_error', error_description: 'Internal server error' };
  }
};

export default errorHandler;
