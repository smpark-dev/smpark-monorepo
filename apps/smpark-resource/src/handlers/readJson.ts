import { ApiError } from '@errors/ApiError';

import type Koa from 'koa';

// 본문을 JSON으로 읽는다. 정한 크기를 넘으면 다 읽지 않고 거절한다
export const readJson = async (ctx: Koa.Context, maxBytes: number): Promise<unknown> => {
  if (!ctx.is('application/json')) {
    throw new ApiError(415, 'invalid_request', 'Content-Type must be application/json');
  }
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of ctx.req) {
    size += chunk.length;
    if (size > maxBytes) throw new ApiError(413, 'invalid_request', 'Body is too large');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new ApiError(400, 'invalid_request', 'Invalid JSON');
  }
};
