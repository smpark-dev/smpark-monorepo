import { expect, test } from '@playwright/test';

import { CHAT_SCRIPT, fulfillChatScript } from './chatScript';

import type { Page, WebSocketRoute } from '@playwright/test';

const CHAT = /^https:\/\/chat\.test/;
const NOW = new Date().toISOString();

const message = (seq: number, from: 'visitor' | 'manager', text: string) => ({
  id: `m${seq}`,
  seq,
  from,
  text,
  sentAt: NOW,
});
const room = (id: string, number: number, lastText: string) => ({
  id,
  number,
  lastText,
  blocked: false,
  lastMessageAt: NOW,
  lastFrom: 'visitor',
  lastSeq: 1,
  page: '/topics/network/tcp-udp',
  visitorReadSeq: 0,
  managerReadSeq: 0,
  doneSeq: 0,
  unread: 1,
});

// 로그인과 채팅 서버를 흉내 낸다. 관리자가 아니면 토큰을 주지 않는다
const signIn = async (page: Page, { isManager }: { isManager: boolean }) => {
  const rooms = [room('a', 4821, '그림이 이상해요'), room('b', 1093, '고맙습니다')];
  const frames: Array<Record<string, unknown>> = [];
  const posts: string[] = [];
  let socket: WebSocketRoute | undefined;
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, content-type',
  };
  await page.route('**/api/auth/session', (route) =>
    route.fulfill({
      json: { provider: 'smpark', user: { id: 'me' }, expires: '2099-01-01T00:00:00.000Z' },
    }),
  );
  await page.route('**/api/study/**', (route) =>
    route.fulfill({ status: 503, json: { error: 'not_configured' } }),
  );
  await page.route('**/api/chat/session', (route) =>
    isManager
      ? route.fulfill({ status: 201, json: { token: 'manager', expiresIn: 3600 } })
      : route.fulfill({ status: 403, json: { error: 'insufficient_scope' } }),
  );
  await page.route(CHAT, (route) => {
    const request = route.request();
    const { pathname } = new URL(request.url());
    if (pathname === CHAT_SCRIPT) return fulfillChatScript(route);
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    if (request.method() === 'POST') {
      posts.push(pathname);
      return route.fulfill({ status: 204, headers });
    }
    if (pathname === '/chat/manage/rooms') return route.fulfill({ headers, json: { rooms } });
    const found = rooms.find(({ id }) => id === pathname.split('/')[4]);
    return route.fulfill({
      headers,
      json: {
        messages: [message(1, 'visitor', found?.lastText ?? '')],
        visitorReadSeq: 0,
        managerReadSeq: 0,
      },
    });
  });
  await page.routeWebSocket(/^wss:\/\/chat\.test/, (route) => {
    socket = route;
    route.onMessage((data) => {
      const input = JSON.parse(String(data));
      frames.push(input);
      if (input.type === 'auth') route.send(JSON.stringify({ type: 'ready' }));
      if (input.type === 'send') {
        const saved = { ...message(2, 'manager', input.text), id: input.id };
        route.send(JSON.stringify({ type: 'sent', roomId: input.roomId, message: saved }));
      }
    });
  });
  return {
    frames,
    posts,
    say: (roomId: string, seq: number, text: string) =>
      socket?.send(
        JSON.stringify({ type: 'message', roomId, message: message(seq, 'visitor', text) }),
      ),
  };
};

const list = (page: Page) => page.getByRole('list', { name: '대화 목록' });
const input = (page: Page) => page.getByRole('textbox', { name: '메시지' });

test('답하는 사람에게는 사이트 어디서나 답할 것의 수가 보인다', async ({ page }) => {
  const server = await signIn(page, { isManager: true });
  await page.goto('/topics');
  const button = page.getByRole('link', { name: '상담 , 답할 것 2개' });
  await expect(button).toBeVisible();
  await expect(page.getByRole('button', { name: '질문하기' })).toHaveCount(0);
  await button.click();
  await expect(page).toHaveURL(/\/my\/chat$/);
  await expect(list(page).getByRole('button')).toHaveCount(2);
  // 페이지를 옮겨도 같은 연결을 이어 쓴다
  expect(server.frames.filter(({ type }) => type === 'auth')).toHaveLength(1);
});

test('대화를 열어 답하고, 쓰다 만 답은 방마다 남는다', async ({ page }) => {
  const server = await signIn(page, { isManager: true });
  await page.goto('/my/chat');
  await list(page).getByRole('button', { name: /4821/ }).click();
  await expect(page.getByRole('log')).toContainText('그림이 이상해요');
  await expect(page.getByRole('link', { name: '네트워크 2장' })).toBeVisible();
  await expect.poll(() => server.frames).toContainEqual({ type: 'read', roomId: 'a', seq: 1 });

  await input(page).fill('확인해 볼게요');
  await input(page).press('Enter');
  await expect(list(page).getByRole('button', { name: /4821/ })).toContainText('나: 확인해 볼게요');
  await expect(page.getByRole('button', { name: '답할 것 1' })).toBeVisible();

  await input(page).fill('쓰다 만 답');
  await list(page).getByRole('button', { name: /1093/ }).click();
  await expect(input(page)).toHaveValue('');
  await page.goBack();
  await expect(input(page)).toHaveValue('쓰다 만 답');
});

test('답하지 않고 끝내면 답할 것에서 빠지고, 차단하고 풀 수 있다', async ({ page }) => {
  const server = await signIn(page, { isManager: true });
  await page.goto('/my/chat?room=b');
  await page.getByRole('button', { name: '끝내기' }).click();
  await expect(page.getByRole('button', { name: '답할 것 1' })).toBeVisible();
  await expect(page.getByRole('button', { name: '끝내기' })).toHaveCount(0);
  await page.getByRole('button', { name: '차단', exact: true }).click();
  await page.getByRole('button', { name: '차단 풀기' }).click();
  await expect(page.getByRole('button', { name: '차단', exact: true })).toBeVisible();
  expect(server.posts).toEqual([
    '/chat/manage/rooms/b/done',
    '/chat/manage/rooms/b/block',
    '/chat/manage/rooms/b/block',
  ]);
});

test('휴대폰에서는 목록과 대화를 오가고, 뒤로 가기로 목록에 돌아온다', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 760 });
  const server = await signIn(page, { isManager: true });
  await page.goto('/my/chat');
  await list(page).getByRole('button', { name: /4821/ }).click();
  await expect(page.getByRole('log')).toBeVisible();
  await expect(list(page)).toBeHidden();
  server.say('a', 2, '새 글이에요');
  await expect(page.getByRole('log')).toContainText('새 글이에요');
  await page.goBack();
  await expect(list(page)).toBeVisible();
});

test('답하는 사람이 아니면 상담 화면을 볼 수 없고, 묻는 창이 보인다', async ({ page }) => {
  const server = await signIn(page, { isManager: false });
  await page.goto('/my/chat');
  await expect(page.getByText('채팅에 답하는 사람만 볼 수 있어요.')).toBeVisible();
  await expect(page.getByRole('button', { name: '질문하기' })).toBeVisible();
  expect(server.frames).toHaveLength(0);
});
