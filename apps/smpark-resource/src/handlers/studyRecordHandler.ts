import { readJson } from './readJson';

import type { AppState } from '@app';
import type { StudyRecordService } from '@services/studyRecordService';
import type Koa from 'koa';

// 한글 2만 자(6만 바이트)와 JSON의 따옴표·줄바꿈 표시까지 담는 크기
const MAX_BODY_BYTES = 128 * 1024;

const ownerOf = (ctx: Koa.Context) => (ctx.state as AppState).tokenPayload.sub;

// 남의 기록을 볼 길이 없게, 주인은 요청이 아니라 검증한 토큰에서만 꺼낸다
export const createStudyRecordHandlers = (service: StudyRecordService) => ({
  list: async (ctx: Koa.Context) => {
    // 개인 기록이 중간 캐시에 남지 않게 한다
    ctx.set('Cache-Control', 'private, no-store');
    ctx.body = { records: await service.list(ownerOf(ctx), ctx.query) };
  },
  save: async (ctx: Koa.Context) => {
    await service.save(ownerOf(ctx), await readJson(ctx, MAX_BODY_BYTES));
    ctx.status = 204;
  },
});
