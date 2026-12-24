import { expect, test } from '@playwright/test';

import { fulfillChatScript } from './chatScript';
import { openShop } from './otherSite';

import type { Page, WebSocketRoute } from '@playwright/test';

// 빌드할 때 넣은 주소(ci.yml의 SMPARK_RESOURCE_BASE_URI)로 가는 요청을 가로채, 서버와 같은 약속으로 답한다
const CHAT = /^https:\/\/chat\.test/;
const CHAPTER = '/topics/network/web-request';

type Message = {
  id: string;
  seq: number;
  from: 'visitor' | 'manager';
  text: string;
  sentAt: string;
};

const mockServer = async (page: Page) => {
  const messages: Message[] = [];
  const reads = { visitorReadSeq: 0, managerReadSeq: 0 };
  const sockets: WebSocketRoute[] = [];
  const pages: string[] = [];
  let rooms = 0;
  let mail: string | undefined;
  const cors = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, content-type',
  };
  const add = (from: Message['from'], text: string, id = crypto.randomUUID()) => {
    const message = { id, seq: messages.length + 1, from, text, sentAt: new Date().toISOString() };
    messages.push(message);
    return message;
  };

  await page.route(CHAT, async (route) => {
    const url = new URL(route.request().url());
    if (await fulfillChatScript(route)) return undefined;
    if (route.request().method() === 'OPTIONS')
      return route.fulfill({ status: 204, headers: cors });
    if (url.pathname === '/chat/rooms') {
      rooms += 1;
      return route.fulfill({ status: 201, headers: cors, json: { roomId: 'r1', token: 't1' } });
    }
    if (url.pathname === '/chat/room/mail') {
      mail = route.request().postDataJSON().on ? undefined : 'off';
      return route.fulfill({ status: 204, headers: cors });
    }
    const after = url.searchParams.get('after');
    const before = Number(url.searchParams.get('before') ?? Infinity);
    const found = after
      ? messages.filter(({ seq }) => seq > Number(after))
      : messages.filter(({ seq }) => seq < before).slice(-30);
    return route.fulfill({ headers: cors, json: { messages: found, ...reads, mail } });
  });
  await page.routeWebSocket(/^wss:\/\/chat\.test/, (socket) => {
    sockets.push(socket);
    socket.onMessage((data) => {
      const input = JSON.parse(String(data));
      if (input.type === 'auth') socket.send(JSON.stringify({ type: 'ready' }));
      if (input.type === 'send') {
        pages.push(input.page);
        const message =
          messages.find(({ id }) => id === input.id) ?? add('visitor', input.text, input.id);
        socket.send(JSON.stringify({ type: 'sent', roomId: 'r1', message }));
      }
      if (input.type === 'read') reads.visitorReadSeq = input.seq;
    });
  });

  return {
    messages,
    reads,
    pages,
    rooms: () => rooms,
    connections: () => sockets.length,
    answer: (text: string) => {
      const message = add('manager', text);
      sockets.at(-1)?.send(JSON.stringify({ type: 'message', roomId: 'r1', message }));
    },
    readByManager: () => {
      reads.managerReadSeq = messages.length;
      sockets
        .at(-1)
        ?.send(
          JSON.stringify({ type: 'read', roomId: 'r1', side: 'manager', seq: messages.length }),
        );
    },
    drop: () => sockets.at(-1)?.close({ code: 1001 }),
  };
};

const open = (page: Page) => page.getByRole('button', { name: '질문하기' }).click();
const panel = (page: Page) => page.getByRole('dialog', { name: 'SMPARK' });

test('채팅으로 묻고 답을 받는다', async ({ page }) => {
  const server = await mockServer(page);
  await page.goto(CHAPTER);
  await open(page);
  // 열어 보기만 해서는 서버에 방을 만들지 않는다
  expect(server.rooms()).toBe(0);

  const input = page.getByRole('textbox', { name: '메시지' });
  await expect(input).toBeFocused();
  await page.getByRole('button', { name: '이 장에서 궁금한 게 있어요.' }).click();
  await expect(input).toHaveValue('이 장에서 궁금한 게 있어요. ');
  await input.fill('TTL은 누가 정하나요?');
  await input.press('Enter');

  const log = panel(page).getByRole('log');
  await expect(log).toContainText('TTL은 누가 정하나요?');
  await expect(log.getByText('보냄', { exact: true })).toBeAttached();
  expect(server.pages).toEqual([CHAPTER]);
  server.readByManager();
  await expect(log.getByText('읽음', { exact: true })).toBeAttached();
  server.answer('도메인 주인이 정해요.');
  await expect(log).toContainText('도메인 주인이 정해요.');
  await expect.poll(() => server.reads.visitorReadSeq).toBe(2);
});

// 사이트에 로그인한 방문자. 답하는 사람은 아니다
const logIn = async (page: Page, provider: string) => {
  await page.route('**/api/auth/session', (route) =>
    route.fulfill({
      json: { provider, user: { id: 'tester' }, expires: '2099-01-01T00:00:00.000Z' },
    }),
  );
  await page.route('**/api/study/**', (route) =>
    route.fulfill({ status: 503, json: { error: 'not_configured' } }),
  );
  await page.route('**/api/chat/session', (route) =>
    route.fulfill({ status: 403, json: { error: 'insufficient_scope' } }),
  );
  const linked: unknown[] = [];
  await page.route('**/api/chat/account', (route) => {
    linked.push(route.request().postDataJSON());
    return route.fulfill({ json: { linked: true } });
  });
  return linked;
};

test('메일의 링크로 돌아오면 창이 열려 있고, 로그인하지 않았으면 로그인을 권한다', async ({
  page,
}) => {
  await mockServer(page);
  await page.goto(CHAPTER);
  await open(page);
  const login = panel(page).getByRole('button', { name: '로그인' });
  await expect(login).toBeHidden();
  await page.getByRole('textbox', { name: '메시지' }).fill('질문');
  await page.keyboard.press('Enter');
  await expect(login).toBeVisible();
  // 주소를 적게 하면 남의 주소로 메일을 보내게 할 수 있다
  await expect(panel(page).getByRole('textbox')).toHaveCount(1);

  await page.goto(`${CHAPTER}?smpchat=open`);
  await expect(page).toHaveURL(new RegExp(`${CHAPTER}$`));
  await login.click();
  await expect(page).toHaveURL(/\/login$/);
  await expect(panel(page)).toBeHidden();
});

for (const provider of ['smpark', 'google', 'github']) {
  test(`${provider}로 로그인했으면 로그인한 이메일로 알리고, 그만 받거나 다시 받는다`, async ({
    page,
  }) => {
    await mockServer(page);
    const linked = await logIn(page, provider);
    await page.goto(CHAPTER);
    await open(page);
    await page.getByRole('textbox', { name: '메시지' }).fill('질문');
    await page.keyboard.press('Enter');
    await expect(panel(page)).toContainText('답이 오면 로그인한 이메일로 알려 드려요.');
    expect(linked).toEqual([{ roomToken: 't1' }]);
    await panel(page).getByRole('button', { name: '그만 받기' }).click();
    const again = panel(page).getByRole('button', { name: '다시 받기' });
    await expect(again).toBeFocused();
    await again.click();
    await expect(panel(page).getByRole('button', { name: '그만 받기' })).toBeFocused();
    expect(linked).toHaveLength(2);
  });
}

test('한 브라우저에서 계정을 바꾸면 앞 사람의 대화가 보이지 않는다', async ({ page }) => {
  await mockServer(page);
  await logIn(page, 'smpark');
  await page.goto(CHAPTER);
  await open(page);
  await page.getByRole('textbox', { name: '메시지' }).fill('tester의 질문');
  await page.keyboard.press('Enter');
  const log = panel(page).getByRole('log');
  // 화면에는 보내는 중에도 보인다. 저장된 뒤에 계정을 바꾼다
  await expect(log.getByText('보냄', { exact: true })).toBeAttached();

  await logIn(page, 'google');
  await page.reload();
  await open(page);
  await expect(panel(page)).toContainText('막힌 곳이');
  await expect(panel(page)).not.toContainText('tester의 질문');

  await logIn(page, 'smpark');
  await page.reload();
  await open(page);
  await expect(log).toContainText('tester의 질문');
});

test('닫아 두면 안 읽은 답의 수가 뜨고, 새로고침해도 대화가 이어진다', async ({ page }) => {
  const server = await mockServer(page);
  await page.goto(CHAPTER);
  await open(page);
  await page.getByRole('textbox', { name: '메시지' }).fill('질문');
  await page.getByRole('button', { name: '보내기', exact: true }).click();
  await expect(panel(page).getByText('보냄', { exact: true })).toBeAttached();

  await page.keyboard.press('Escape');
  await expect(panel(page)).toBeHidden();
  await expect(page.getByRole('button', { name: '질문하기' })).toBeFocused();
  server.answer('답이에요');
  await expect(page.getByRole('button', { name: /안 읽은 답 1개/ })).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: /안 읽은 답 1개/ }).click();
  await expect(panel(page).getByRole('log')).toContainText('답이에요');
  expect(server.rooms()).toBe(1);
  await panel(page).getByRole('button', { name: '채팅 닫기' }).click();
  await expect(page.getByRole('button', { name: '질문하기' })).not.toContainText('안 읽은 답');
});

test('끊기면 다시 연결해 그동안 온 답을 받는다', async ({ page }) => {
  const server = await mockServer(page);
  await page.goto(CHAPTER);
  await open(page);
  await page.getByRole('textbox', { name: '메시지' }).fill('질문');
  await page.keyboard.press('Enter');
  await expect(panel(page).getByText('보냄', { exact: true })).toBeAttached();
  await server.drop();
  server.messages.push({
    id: 'missed',
    seq: 2,
    from: 'manager',
    text: '끊긴 사이의 답',
    sentAt: new Date().toISOString(),
  });
  await expect(panel(page).getByRole('log')).toContainText('끊긴 사이의 답');
  expect(server.connections()).toBe(2);
});

test('한글을 조합하는 중의 Enter는 보내지 않는다', async ({ page }) => {
  await mockServer(page);
  await page.goto(CHAPTER);
  await open(page);
  const input = page.getByRole('textbox', { name: '메시지' });
  await input.fill('안녕');
  await input.dispatchEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true });
  await expect(panel(page).getByRole('log')).toHaveCount(0);
  await expect(input).toHaveValue('안녕');
});

test('말을 건 적이 없는 사람은 채팅 서버에 연결하지 않는다', async ({ page }) => {
  const server = await mockServer(page);
  await page.goto(CHAPTER);
  await expect(page.getByRole('button', { name: '질문하기' })).toBeVisible();
  await page.waitForLoadState('networkidle');
  expect(server.connections()).toBe(0);
});

test('휴대폰에서 빈칸을 채우는 동안에는 채팅 단추가 비켜난다', async ({ page }) => {
  await mockServer(page);
  await page.setViewportSize({ width: 390, height: 760 });
  await page.goto(CHAPTER);
  const launcher = page.getByRole('button', { name: '질문하기' });
  await expect(launcher).toBeVisible();
  await page.getByRole('button', { name: '빈칸 채우기' }).click();
  await expect(launcher).toBeHidden();
  await page.getByRole('button', { name: '그만하고 이름 보기' }).click();
  await expect(launcher).toBeVisible();
});

test('리액트가 없는 다른 사이트에도 script 한 줄로 붙는다', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (entry) => entry.type() === 'error' && errors.push(entry.text()));
  page.on('pageerror', (error) => errors.push(String(error)));
  const server = await mockServer(page);
  await openShop(
    page,
    'data-client-id="shop" data-title="가게" data-label="문의" data-side="left" data-starters="배송 문의|반품 문의"',
  );

  const launcher = page.getByRole('button', { name: '문의', exact: true });
  await expect(launcher).toBeVisible();
  expect((await launcher.boundingBox())?.x).toBe(24);
  await launcher.click();
  await page.getByRole('button', { name: '반품 문의' }).click();
  const input = page.getByRole('textbox', { name: '메시지' });
  await expect(input).toHaveValue('반품 문의 ');
  await input.pressSequentially('<b>됩니까</b>');
  await input.press('Control+Enter');
  await input.pressSequentially('둘째 줄');
  await input.press('Enter');

  const log = page.getByRole('dialog', { name: '가게' }).getByRole('log');
  await expect(log.getByText('보냄', { exact: true })).toBeAttached();
  await expect(log).toHaveCSS('letter-spacing', 'normal');
  expect(server.messages.map(({ text }) => text)).toEqual(['반품 문의 <b>됩니까</b>\n둘째 줄']);
  expect(server.pages).toEqual(['/']);
  // 채팅에 쓴 글자가 사이트의 단축키로 가지 않는다
  expect(await page.evaluate('window.keys')).toBe(0);
  // 좁은 화면에서는 왼쪽에 둔 창도 화면을 꽉 채운다
  await page.setViewportSize({ width: 390, height: 760 });
  const dialog = page.getByRole('dialog', { name: '가게' });
  // 화면이 바뀌었다는 알림(visualViewport)이 한 박자 늦게 와서, 그 크기가 될 때까지 기다린다
  await expect.poll(() => dialog.boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 760 });
  expect(errors).toEqual([]);
});

test('사이트가 직접 만들고, 글을 바꾸고, 뗄 수 있다', async ({ page }) => {
  await mockServer(page);
  await openShop(page, 'id="smpchat"');
  await page.waitForFunction('window.smpChat');
  await page.evaluate(`
    window.chat = new window.smpChat.setting.chatService('shop', { title: '가게' });
    window.chat.init('here');
  `);
  await expect(page.locator('#here').getByRole('button', { name: '질문하기' })).toBeVisible();
  await page.evaluate("window.chat.setContent({ label: '도와주세요' })");
  await expect(page.getByRole('button', { name: '도와주세요' })).toBeVisible();
  await page.evaluate('window.chat.logout()');
  await expect(page.getByRole('button', { name: '도와주세요' })).toHaveCount(0);
  await page.evaluate('window.chat.init()');
  await expect(page.getByRole('button', { name: '도와주세요' })).toHaveCount(1);
});

test('휴대폰에서 창을 열면 뒤의 글이 멈추고, Enter는 줄을 바꾼다', async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 760 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  const server = await mockServer(page);
  await page.goto(CHAPTER);
  await page.getByRole('button', { name: '질문하기' }).tap();
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden');
  expect(await panel(page).boundingBox()).toEqual({ x: 0, y: 0, width: 390, height: 760 });
  const input = page.getByRole('textbox', { name: '메시지' });
  await input.fill('첫 줄');
  await input.press('Enter');
  await expect(input).toHaveValue('첫 줄\n');
  await input.fill('첫 줄\n둘째 줄');
  await page.getByRole('button', { name: '보내기', exact: true }).tap();
  await expect.poll(() => server.messages[0]?.text).toBe('첫 줄\n둘째 줄');
  await page.getByRole('button', { name: '채팅 닫기' }).tap();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
  await context.close();
});

test('위로 올리면 옛 글이 붙고, 보던 글은 제자리에 있다', async ({ page }) => {
  const server = await mockServer(page);
  await page.goto(CHAPTER);
  await open(page);
  await page.getByRole('textbox', { name: '메시지' }).fill('첫 글');
  await page.keyboard.press('Enter');
  await expect(panel(page).getByText('보냄', { exact: true })).toBeAttached();
  for (let i = 2; i <= 60; i += 1) server.answer(`글 ${i}`);
  await page.reload();
  await open(page);

  const log = panel(page).getByRole('log');
  // 처음에는 끝의 30개만 온다
  await expect(log.getByText('글 60', { exact: true })).toBeInViewport();
  await expect(log.getByText('글 31', { exact: true })).toBeAttached();
  await expect(log.getByText('글 30', { exact: true })).toHaveCount(0);
  await log.evaluate((dom) => dom.scrollTo(0, 60));
  await expect(log.getByText('글 2', { exact: true })).toBeAttached();
  await expect(log.getByText('글 31', { exact: true })).toBeInViewport();
});
