import { roomChannel, siteChannel } from '@services/chatHub';

import { openChatStream } from './chatStream';
import { readJson } from './readJson';

import type { AppState } from '@app';
import type { ChatHub } from '@services/chatHub';
import type { ChatService } from '@services/chatService';
import type Koa from 'koa';

// 한글 1,000자(3,000바이트)와 함께 오는 칸을 담는 크기
const MAX_BODY_BYTES = 8 * 1024;

const bodyOf = (ctx: Koa.Context) => readJson(ctx, MAX_BODY_BYTES);
const bearer = (ctx: Koa.Context) => /^Bearer (\S+)$/i.exec(ctx.get('Authorization'))?.[1] ?? '';
const roomIdOf = (ctx: Koa.Context) => (ctx.params as { roomId: string }).roomId;

/**
 * 손님의 주소. 서버의 포트는 밖에 열려 있지 않고 Cloudflare만 들어오므로 이 머리말을 믿을 수 있다.
 * X-Forwarded-For의 맨 앞은 손님이 지어낼 수 있어 쓰지 않는다.
 * IPv6는 한 집이 아주 많은 주소를 가지므로 앞 네 덩어리(/64)로 묶는다.
 */
export const clientAddress = (ctx: Koa.Context): string => {
  const address = ctx.get('CF-Connecting-IP') || ctx.ip;
  if (!address.includes(':') || address.startsWith('::ffff:')) return address;
  const [head, tail] = address.split('::');
  const front = head ? head.split(':') : [];
  const back = tail ? tail.split(':') : [];
  const zeros = Array<string>(Math.max(0, 8 - front.length - back.length)).fill('0');
  return [...front, ...(tail === undefined ? [] : zeros), ...back].slice(0, 4).join(':');
};

export const createChatHandlers = (chat: ChatService, hub: ChatHub) => {
  const visitor = (ctx: Koa.Context) => chat.visitorRoom(bearer(ctx), ctx.get('Origin'));
  const manager = (ctx: Koa.Context) => chat.managerSession(bearer(ctx), ctx.get('Origin'));
  const reply = (ctx: Koa.Context, body: object, status = 200) => {
    ctx.set('Cache-Control', 'private, no-store');
    ctx.status = status;
    ctx.body = body;
  };

  return {
    openRoom: async (ctx: Koa.Context) => {
      const room = await chat.openRoom(await bodyOf(ctx), ctx.get('Origin'), clientAddress(ctx));
      reply(ctx, room, 201);
    },
    messages: async (ctx: Koa.Context) => {
      reply(ctx, await chat.messages(await visitor(ctx), ctx.query));
    },
    send: async (ctx: Koa.Context) => {
      const room = await visitor(ctx);
      reply(ctx, { message: await chat.sendAsVisitor(room, await bodyOf(ctx)) }, 201);
    },
    read: async (ctx: Koa.Context) => {
      await chat.readAsVisitor(await visitor(ctx), await bodyOf(ctx));
      ctx.status = 204;
    },
    stream: async (ctx: Koa.Context) => {
      openChatStream(ctx, hub, roomChannel((await visitor(ctx)).id));
    },
    manage: {
      openSession: async (ctx: Koa.Context) => {
        const { tokenPayload } = ctx.state as AppState;
        reply(ctx, await chat.openManagerSession(tokenPayload), 201);
      },
      rooms: async (ctx: Koa.Context) => {
        reply(ctx, await chat.rooms(await manager(ctx)));
      },
      messages: async (ctx: Koa.Context) => {
        reply(ctx, await chat.messagesAsManager(await manager(ctx), roomIdOf(ctx), ctx.query));
      },
      send: async (ctx: Koa.Context) => {
        const session = await manager(ctx);
        const message = await chat.sendAsManager(session, roomIdOf(ctx), await bodyOf(ctx));
        reply(ctx, { message }, 201);
      },
      read: async (ctx: Koa.Context) => {
        await chat.readAsManager(await manager(ctx), roomIdOf(ctx), await bodyOf(ctx));
        ctx.status = 204;
      },
      block: async (ctx: Koa.Context) => {
        await chat.block(await manager(ctx), roomIdOf(ctx), await bodyOf(ctx));
        ctx.status = 204;
      },
      stream: async (ctx: Koa.Context) => {
        openChatStream(ctx, hub, siteChannel((await manager(ctx)).clientId));
      },
    },
  };
};
