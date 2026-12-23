import { clientAddress } from './clientAddress';
import { readJson } from './readJson';

import type { AppState } from '@app';
import type { ChatService } from '@services/chatService';
import type Koa from 'koa';

const MAX_BODY_BYTES = 1024;
// 로그인 표는 서명이 들어 있어 길다
const MAX_TICKET_BYTES = 4096;
// 알린 방 100개의 번호가 들어간다
const MAX_ALERTS_BYTES = 16 * 1024;

const bodyOf = (ctx: Koa.Context) => readJson(ctx, MAX_BODY_BYTES);
const bearer = (ctx: Koa.Context) => /^Bearer (\S+)$/i.exec(ctx.get('Authorization'))?.[1] ?? '';
const roomIdOf = (ctx: Koa.Context) => (ctx.params as { roomId: string }).roomId;

// 실시간으로 오가는 것(보내기, 읽음, 새 소식)은 chatSocket.ts가 맡는다
export const createChatHandlers = (chat: ChatService) => {
  const visitor = (ctx: Koa.Context) => chat.visitorRoom(bearer(ctx), ctx.get('Origin'));
  const manager = (ctx: Koa.Context) => chat.managerSession(bearer(ctx), ctx.get('Origin'));
  const reply = (ctx: Koa.Context, body: object, status = 200) => {
    ctx.set('Cache-Control', 'private, no-store');
    ctx.status = status;
    ctx.body = body;
  };

  return {
    openRoom: async (ctx: Koa.Context) => {
      const room = await chat.openRoom(
        await bodyOf(ctx),
        ctx.get('Origin'),
        clientAddress(ctx.req),
      );
      reply(ctx, room, 201);
    },
    messages: async (ctx: Koa.Context) => {
      reply(ctx, await chat.messagesAsVisitor(await visitor(ctx), ctx.query));
    },
    linkAccount: async (ctx: Koa.Context) => {
      const { tokenPayload } = ctx.state as AppState;
      reply(ctx, await chat.linkAccount(tokenPayload, await bodyOf(ctx)));
    },
    setEmail: async (ctx: Koa.Context) => {
      await chat.setEmail(await visitor(ctx), await bodyOf(ctx));
      ctx.status = 204;
    },
    alerts: {
      list: async (ctx: Koa.Context) => {
        reply(ctx, await chat.alerts(bearer(ctx)));
      },
      sent: async (ctx: Koa.Context) => {
        await chat.markAlerted(bearer(ctx), await readJson(ctx, MAX_ALERTS_BYTES));
        ctx.status = 204;
      },
      replies: async (ctx: Koa.Context) => {
        reply(ctx, await chat.replies(bearer(ctx)));
      },
      replied: async (ctx: Koa.Context) => {
        await chat.markReplied(bearer(ctx), await readJson(ctx, MAX_ALERTS_BYTES));
        ctx.status = 204;
      },
    },
    manage: {
      openSession: async (ctx: Koa.Context) => {
        const { tokenPayload } = ctx.state as AppState;
        reply(ctx, await chat.openManagerSession(tokenPayload, bearer(ctx)), 201);
      },
      startLogin: (ctx: Koa.Context) => {
        ctx.set('Cache-Control', 'no-store');
        ctx.redirect(chat.loginUrl(ctx.query));
      },
      login: async (ctx: Koa.Context) => {
        const body = await readJson(ctx, MAX_TICKET_BYTES);
        const session = await chat.openLoginSession(
          body,
          ctx.get('Origin'),
          clientAddress(ctx.req),
        );
        reply(ctx, session, 201);
      },
      logout: async (ctx: Koa.Context) => {
        await manager(ctx);
        await chat.closeSession(bearer(ctx));
        ctx.status = 204;
      },
      rooms: async (ctx: Koa.Context) => {
        reply(ctx, await chat.rooms(await manager(ctx)));
      },
      messages: async (ctx: Koa.Context) => {
        reply(ctx, await chat.messagesAsManager(await manager(ctx), roomIdOf(ctx), ctx.query));
      },
      finish: async (ctx: Koa.Context) => {
        await chat.finish(await manager(ctx), roomIdOf(ctx), await bodyOf(ctx));
        ctx.status = 204;
      },
      block: async (ctx: Koa.Context) => {
        await chat.block(await manager(ctx), roomIdOf(ctx), await bodyOf(ctx));
        ctx.status = 204;
      },
    },
  };
};
