import { readJson } from './readJson';

import type { AppState } from '@app';
import type { OwnerNoteService } from '@services/ownerNoteService';
import type Koa from 'koa';

const MAX_BODY_BYTES = 2 * 1024 * 1024;

const subOf = (ctx: Koa.Context) => (ctx.state as AppState).tokenPayload.sub;

export const createOwnerNoteHandlers = (service: OwnerNoteService) => ({
  read: async (ctx: Koa.Context) => {
    ctx.set('Cache-Control', 'private, no-store');
    ctx.body = await service.read(subOf(ctx));
  },
  replace: async (ctx: Koa.Context) => {
    // 주인이 아니면 본문을 읽기 전에 거절한다
    service.assertOwner(subOf(ctx));
    await service.replace(subOf(ctx), await readJson(ctx, MAX_BODY_BYTES));
    ctx.status = 204;
  },
});
