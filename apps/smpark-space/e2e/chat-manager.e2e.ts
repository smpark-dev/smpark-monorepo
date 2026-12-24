import { createHash } from 'node:crypto';

import { expect, test } from '@playwright/test';

import { fulfillChatScript } from './chatScript';
import { openShop } from './otherSite';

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
  await page.route(CHAT, async (route) => {
    const request = route.request();
    const { pathname } = new URL(request.url());
    if (await fulfillChatScript(route)) return undefined;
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
    push: (event: object) => socket?.send(JSON.stringify(event)),
    say: (roomId: string, seq: number, text: string) =>
      socket?.send(
        JSON.stringify({ type: 'message', roomId, message: message(seq, 'visitor', text) }),
      ),
  };
};

const list = (page: Page) => page.getByRole('list', { name: '대화 목록' });
const input = (page: Page) => page.getByRole('textbox', { name: '메시지' });

test('답하는 사람에게는 어디서나 답할 것의 수가 보이고, 보던 페이지 위에서 답한다', async ({
  page,
}) => {
  const server = await signIn(page, { isManager: true });
  await page.goto('/topics');
  const button = page.getByRole('button', { name: '받은 질문 , 답할 것 2개' });
  await expect(button).toBeVisible();
  await expect(page.getByRole('button', { name: '질문하기' })).toHaveCount(0);
  await button.click();
  const desk = page.getByRole('dialog', { name: '받은 질문' });
  await list(page).getByRole('button', { name: /4821/ }).click();
  await expect(desk.getByRole('log')).toContainText('그림이 이상해요');
  await page.getByRole('button', { name: '받은 질문 닫기' }).click();
  await expect(desk).toBeHidden();
  await expect(page).toHaveURL(/\/topics$/);

  // 크게 보는 페이지는 "내 기록"에 있다. 같은 연결을 이어 쓰고, 닫으면 보던 페이지로 돌아간다
  await page.getByRole('link', { name: '내 기록' }).first().click();
  await page.getByRole('link', { name: /받은 질문/ }).click();
  await expect(page).toHaveURL(/\/my\/chat$/);
  await list(page).getByRole('button', { name: /4821/ }).click();
  await list(page).getByRole('button', { name: /1093/ }).click();
  await page.getByRole('button', { name: '받은 질문 닫기' }).click();
  await expect(page).toHaveURL(/\/my$/);
  await expect(page.getByRole('button', { name: /받은 질문 ,/ })).toBeVisible();
  expect(server.frames.filter(({ type }) => type === 'auth')).toHaveLength(1);
});

test('답하는 화면에 주소로 바로 들어와도 닫을 수 있고, 휴대폰에서는 목록에서 닫는다', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 760 });
  await signIn(page, { isManager: true });
  await page.goto('/my/chat?room=a');
  const close = page.getByRole('button', { name: '받은 질문 닫기' });
  await expect(page.getByRole('log')).toBeVisible();
  await expect(close).toBeHidden();
  await page.getByRole('button', { name: '목록으로' }).click();
  await close.click();
  await expect(page).toHaveURL(/\/my$/);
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

test('방을 고르자마자 뒤로 가도 주소와 화면이 같은 방이다', async ({ page }) => {
  await signIn(page, { isManager: true });
  await page.goto('/my/chat');
  await list(page).getByRole('button', { name: /4821/ }).click();
  await input(page).fill('쓰다 만 답');
  // 느린 기기에서는 두 번의 이동이 한꺼번에 처리된다
  const devtools = await page.context().newCDPSession(page);
  await devtools.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  for (let i = 0; i < 5; i += 1) {
    await list(page)
      .getByRole('button', { name: /1093/ })
      .evaluate((button: HTMLElement) => {
        button.click();
        window.history.back();
      });
    await expect(page).toHaveURL(/room=a$/);
    await expect(input(page)).toHaveValue('쓰다 만 답');
  }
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

test('답하는 사람이 아니면 답하는 화면을 볼 수 없고, 묻는 창이 보인다', async ({ page }) => {
  const files: string[] = [];
  page.on('request', (request) => files.push(new URL(request.url()).pathname));
  const server = await signIn(page, { isManager: false });
  await page.goto('/my/chat');
  await expect(page.getByText('채팅에 답하는 사람만 볼 수 있어요.')).toBeVisible();
  await expect(page.getByRole('button', { name: '질문하기' })).toBeVisible();
  // 쓰지 않을 답하는 화면은 받지도 않는다
  expect(files).toContain('/smpChat/v1/chatService.js');
  expect(files).not.toContain('/smpChat/v1/chatManager.js');
  expect(server.frames).toHaveLength(0);
});

test('리액트가 없는 다른 사이트에서도 단추로 창을 열어 답한다', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (entry) => entry.type() === 'error' && errors.push(entry.text()));
  page.on('pageerror', (error) => errors.push(String(error)));
  const server = await signIn(page, { isManager: true });
  await openShop(page, 'id="smpchat"');
  await page.waitForFunction('window.smpChat');
  await page.evaluate(`
    window.chat = new window.smpChat.setting.chatService('shop', { getToken: async () => 'manager' });
    window.chat.init();
  `);

  await page.getByRole('button', { name: '받은 질문 , 답할 것 2개' }).click();
  const desk = page.getByRole('dialog', { name: '받은 질문' });
  await list(page).getByRole('button', { name: /4821/ }).click();
  await expect(desk.getByRole('log')).toContainText('그림이 이상해요');
  await expect(desk.getByRole('link', { name: '/topics/network/tcp-udp' })).toBeVisible();
  await input(page).fill('확인해 볼게요');
  await input(page).press('Enter');
  await expect(desk.getByRole('log')).toContainText('확인해 볼게요');
  await expect.poll(() => server.frames).toContainEqual({ type: 'read', roomId: 'a', seq: 1 });

  // 창을 닫은 동안 온 글은 읽었다고 알리지 않는다
  await page.keyboard.press('Escape');
  await expect(desk).toBeHidden();
  server.say('a', 3, '아직이요');
  await expect(page.getByRole('button', { name: '받은 질문 , 답할 것 2개' })).toBeVisible();
  const reads = () => server.frames.filter(({ type }) => type === 'read').length;
  expect(reads()).toBe(1);
  await page.getByRole('button', { name: /받은 질문/ }).click();
  await expect.poll(reads).toBe(2);
  // 답에 쓴 글자가 사이트의 단축키로 가지 않는다
  expect(await page.evaluate('window.keys')).toBe(0);

  await page.evaluate("window.chat.setPosition({ side: 'left' })");
  await page.setViewportSize({ width: 390, height: 760 });
  // 화면이 바뀌었다는 알림(visualViewport)이 한 박자 늦게 와서, 그 크기가 될 때까지 기다린다
  await expect.poll(() => desk.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 760 });
  await page.evaluate('window.chat.logout()');
  await expect(page.locator('body > .smpChat')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('로그인한 사람은 아이디로 보이고, 보고 있는 동안 로그인해도 바로 바뀐다', async ({ page }) => {
  const server = await signIn(page, { isManager: true });
  await page.goto('/my/chat');
  await list(page)
    .getByRole('button', { name: /방문자 4821/ })
    .click();
  server.push({ type: 'login', roomId: 'a', login: { provider: 'smpark', id: 'tester' } });
  await expect(list(page).getByRole('button', { name: /tester/ })).toBeVisible();
  await expect(page.getByRole('region', { name: 'tester 대화' })).toBeVisible();
  server.push({ type: 'login', roomId: 'b', login: { provider: 'google' } });
  await expect(list(page).getByRole('button', { name: /구글 사용자 1093/ })).toBeVisible();
});

test('서버가 없는 사이트에서는 smpark로 로그인해 답하고, 로그아웃하면 방문자로 돌아간다', async ({
  page,
}) => {
  await signIn(page, { isManager: false });
  const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' };
  let asked = new URLSearchParams();
  const exchanged: Array<Record<string, string>> = [];
  const loggedOut: Array<string | undefined> = [];
  let socket: WebSocketRoute | undefined;
  // 인증 서버 대신, 바로 로그인된 것으로 치고 표를 붙여 돌려보낸다
  await page.route(/chat\.test\/chat\/manage\/login/, (route) => {
    const request = route.request();
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    if (request.method() === 'POST') {
      exchanged.push(request.postDataJSON());
      return route.fulfill({ status: 201, headers, json: { token: 'mine', expiresIn: 3600 } });
    }
    asked = new URL(request.url()).searchParams;
    const back = new URL(asked.get('return_url') ?? '');
    back.searchParams.set('smpchat_ticket', 'the-ticket');
    // 302로 넘기면 그다음 요청을 가로채지 못하는 크로뮴이 있다(CI의 headless shell). 화면에서 옮긴다
    return route.fulfill({
      contentType: 'text/html',
      body: `<script>location.replace(${JSON.stringify(back.href)})</script>`,
    });
  });
  await page.route(/chat\.test\/chat\/manage\/logout/, (route) => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    loggedOut.push(route.request().headers().authorization);
    return route.fulfill({ status: 204, headers });
  });
  await page.routeWebSocket(/^wss:\/\/chat\.test\/chat\/manage/, (route) => {
    socket = route;
    route.onMessage((data) => {
      if (JSON.parse(String(data)).type === 'auth') route.send(JSON.stringify({ type: 'ready' }));
    });
  });
  const desk = page.getByRole('button', { name: /받은 질문/ });
  const ask = page.getByRole('button', { name: '질문하기' });

  // 이 탭에서 시작하지 않은 표는 쓰지 않는다
  await openShop(page, 'data-client-id="shop"', '', '?smpchat_ticket=someone-else');
  await expect(ask).toBeVisible();
  expect(exchanged).toEqual([]);
  expect(page.url()).toBe('https://shop.test/');

  await openShop(page, 'data-client-id="shop"', '', '?item=7&smpchat=login');
  await expect(desk).toBeVisible();
  expect(page.url()).toBe('https://shop.test/?item=7');
  expect(asked.get('client_id')).toBe('shop');
  const [{ ticket, codeVerifier }] = exchanged;
  expect(ticket).toBe('the-ticket');
  const challenge = createHash('sha256').update(codeVerifier).digest('base64url');
  expect(asked.get('code_challenge')).toBe(challenge);

  // 새로고침해도 다시 로그인하지 않는다
  await page.reload();
  await desk.click();
  await expect(list(page).getByRole('button', { name: /4821/ })).toBeVisible();
  expect(exchanged).toHaveLength(1);

  // 등록이 바뀌거나 기한이 끝나면 알리고, 다시 로그인하면 보던 화면으로 돌아온다
  await list(page).getByRole('button', { name: /4821/ }).click();
  await expect(input(page)).toBeVisible();
  socket?.send(JSON.stringify({ type: 'error', error: 'invalid_token' }));
  await expect(page.getByText('로그인이 끝났어요')).toBeVisible();
  await expect(input(page)).toBeHidden();
  await page.getByRole('button', { name: '다시 로그인' }).click();
  await expect.poll(() => exchanged.length).toBe(2);
  expect(page.url()).toBe('https://shop.test/?item=7');
  await desk.click();

  await page.getByRole('button', { name: '로그아웃' }).click();
  await expect(ask).toBeVisible();
  await expect(desk).toHaveCount(0);
  expect(loggedOut).toEqual(['Bearer mine']);
  await page.reload();
  await expect(ask).toBeVisible();
});
