import { ApiError } from '@errors/ApiError';

import type { AppState } from '@app';
import type { StudyRecordService } from '@services/studyRecordService';
import type Koa from 'koa';

// 한글 2만 자(6만 바이트)와 JSON의 따옴표·줄바꿈 표시까지 담는 크기
const MAX_BODY_BYTES = 128 * 1024;

const readJson = async (ctx: Koa.Context): Promise<unknown> => {
  if (!ctx.is('application/json')) {
    throw new ApiError(415, 'invalid_request', 'Content-Type must be application/json');
  }
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of ctx.req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new ApiError(413, 'invalid_request', 'Body is too large');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new ApiError(400, 'invalid_request', 'Invalid JSON');
  }
};

const ownerOf = (ctx: Koa.Context) => (ctx.state as AppState).tokenPayload.sub;

// 남의 기록을 볼 길이 없게, 주인은 요청이 아니라 검증한 토큰에서만 꺼낸다
export const createStudyRecordHandlers = (service: StudyRecordService) => ({
  list: async (ctx: Koa.Context) => {
    // 개인 기록이 중간 캐시에 남지 않게 한다
    ctx.set('Cache-Control', 'private, no-store');
    ctx.body = { records: await service.list(ownerOf(ctx), ctx.query) };
  },
  save: async (ctx: Koa.Context) => {
    await service.save(ownerOf(ctx), await readJson(ctx));
    ctx.status = 204;
  },
});
