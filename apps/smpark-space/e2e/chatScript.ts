import path from 'node:path';

import type { Route } from '@playwright/test';

// 리소스 서버가 내려 주는 채팅창. 진짜 묶은 파일을 쓴다(먼저 yarn nx build smpark-chat)
export const CHAT_SCRIPT = '/smpChat/v1/chatService.js';
export const fulfillChatScript = (route: Route) =>
  route.fulfill({
    contentType: 'text/javascript; charset=utf-8',
    path: path.join(__dirname, '../../../dist/libs/smpark-chat/chatService.js'),
  });
