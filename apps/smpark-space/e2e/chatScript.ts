import path from 'node:path';

import type { Route } from '@playwright/test';

const CHAT_SCRIPT = /^\/smpChat\/v1\/(chatService|chatManager)\.js$/;

/**
 * 리소스 서버가 내려 주는 채팅 파일이면 답하고 true를 돌려준다.
 * 진짜 묶은 파일을 쓴다(먼저 yarn nx build smpark-chat)
 */
export const fulfillChatScript = async (route: Route) => {
  const file = CHAT_SCRIPT.exec(new URL(route.request().url()).pathname)?.[1];
  if (!file) return false;
  await route.fulfill({
    contentType: 'text/javascript; charset=utf-8',
    headers: { 'Access-Control-Allow-Origin': '*' },
    path: path.join(__dirname, `../../../dist/libs/smpark-chat/${file}.js`),
  });
  return true;
};
