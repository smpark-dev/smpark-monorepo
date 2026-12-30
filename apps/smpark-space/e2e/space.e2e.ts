import { expect, test } from '@playwright/test';

const CHAPTER = '/topics/network/web-request';

test('분야에서 장까지 눌러서 들어간다', async ({ page }) => {
  await page.goto('/topics');
  await page
    .getByRole('main')
    .getByRole('link', { name: /네트워크/ })
    .first()
    .click();
  await expect(page).toHaveURL('/topics/network');
  await page
    .getByRole('main')
    .getByRole('link', { name: /웹 요청이 오가는 과정/ })
    .click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('웹 요청이 오가는 과정');
});

test('꼭 나오는 질문을 모아 보고, 꼬리 질문을 누르면 그 장의 질문으로 간다', async ({ page }) => {
  await page.goto('/topics');
  await page.getByRole('link', { name: /꼭 나오는 질문만 모아 보기/ }).click();
  await expect(page).toHaveURL('/must');

  const card = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'TCP와 UDP는 어떻게 다른가요?' }),
  });
  await expect(card.getByText('핵심 키워드')).toBeHidden();
  await card.getByText('모범 답안 보기').click();
  await expect(card.getByText('핵심 키워드')).toBeVisible();

  const followUp = card.getByRole('listitem').getByRole('link').first();
  const title = await followUp.innerText();
  await followUp.click();
  await expect(page).toHaveURL(/\/topics\/network\/tcp-udp#/);
  await expect(page.getByRole('heading', { name: title })).toBeInViewport();
});

test('장을 다 읽으면 맨 아래에서 앞뒤 장과 목록으로 간다', async ({ page }) => {
  await page.goto('/topics/network/web-request');
  const nav = page.getByRole('navigation', { name: '다른 장으로' });
  await expect(nav.getByRole('link', { name: '이전 장' })).toHaveCount(0);
  await nav.getByRole('link', { name: '다음 장' }).click();
  await expect(page).not.toHaveURL(/web-request/);
  await nav.getByRole('link', { name: '이전 장' }).click();
  await expect(page).toHaveURL(/web-request/);
  await nav.getByRole('link', { name: '목록으로' }).click();
  await expect(page).toHaveURL(/topics\/network$/);
});

test('용어를 누르면 풀이가 뜨고 Esc로 닫힌다', async ({ page }) => {
  await page.goto(CHAPTER);
  await page.getByRole('article').getByRole('button', { name: 'IP 주소' }).first().click();
  await expect(page.getByRole('note')).toContainText('발음');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('note')).toBeHidden();
});

test('로그인하지 않고 쓴 답은 이 브라우저에 남는다', async ({ page }) => {
  await page.goto(CHAPTER);
  const answer = page.getByRole('main').getByRole('textbox').first();
  await expect(answer).toBeEditable();
  await answer.fill('주소를 숫자로 바꾼다');
  await expect(page.getByText('저장했어요').first()).toBeVisible();
  await page.reload();
  await expect(answer).toHaveValue('주소를 숫자로 바꾼다');
});

test('그림의 빈칸을 채우면 지난 결과가 남는다', async ({ page }) => {
  // 칸마다 부드럽게 옮겨 가는 화면을 기다리지 않게 한다
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(CHAPTER);
  await page.getByRole('button', { name: '빈칸 채우기' }).click();
  const blanks = page.locator('[data-blank]:visible');
  const total = await blanks.count();
  expect(total).toBeGreaterThan(0);
  for (let left = total; left > 0; left -= 1) {
    await blanks.first().click();
    await page.getByRole('button', { name: '모르겠어요, 정답 보기' }).click();
    await expect(blanks).toHaveCount(left - 1);
  }
  await expect(page.getByText(`다 채웠어요. ${total}칸 중 0칸을`)).toBeVisible();
  await page.reload();
  await expect(page.getByText(`${total}칸 중 0칸을 한 번에 맞혔어요`)).toBeVisible();
});

test('별 개수를 0으로 하면 별 배경을 그리지 않고, 다시 와도 그대로다', async ({ page }) => {
  await page.goto('/topics');
  await expect(page.locator('canvas')).toBeAttached();
  await page.getByRole('button', { name: '별 개수 바꾸기' }).click();
  await page.getByRole('slider', { name: '별 개수' }).fill('0');
  await expect(page.locator('canvas')).toHaveCount(0);
  await page.reload();
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('밝은 화면에서는 같은 슬라이드 바로 빛의 크기를 바꾼다', async ({ page }) => {
  await page.goto('/topics');
  await page.evaluate(() => localStorage.setItem('theme', 'light'));
  await page.reload();
  const flare = page.locator('.sun-flare');
  await expect(flare).toBeVisible();
  const spin = (nth: number) =>
    flare
      .locator('.flare-hexagon')
      .nth(nth)
      .evaluate((el) => getComputedStyle(el).rotate);
  const before = await spin(0);
  await expect.poll(() => spin(0)).not.toBe(before);
  // 스타일이 빌드에서 빠지면 모양이 없어진다
  await expect(flare.locator('.flare-hexagon').first()).toHaveCSS('clip-path', /polygon/);
  await page.getByRole('button', { name: '빛 크기 바꾸기' }).click();
  const width = async () => (await flare.locator('.flare-ring').boundingBox())?.width ?? 0;
  const normal = await width();
  await page.getByRole('slider', { name: '빛 크기' }).fill('50');
  await expect.poll(width).toBeLessThan(normal * 0.6);
  await page.getByRole('slider', { name: '빛 크기' }).fill('0');
  await expect(flare).toHaveCount(0);
});

test('밝은 화면을 고르면 다시 와도 그대로다', async ({ page }) => {
  await page.goto('/topics');
  await page.getByRole('button', { name: '밝은 화면으로 바꾸기' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('로그인 단추는 저마다 이름으로 읽힌다', async ({ page }) => {
  await page.goto('/login');
  for (const name of ['Google', 'Github', 'Smpark']) {
    await expect(page.getByRole('button', { name, exact: true })).toBeVisible();
  }
});

test('없는 주소는 로그인 화면이 아니라 404를 보여 준다', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: '페이지를 찾을 수 없어요' })).toBeVisible();
});

test('휴대폰에서 용어 풀이가 화면 밖으로 잘리지 않는다', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(CHAPTER);
  // 접힌 칸 속 용어는 펼치기 전에는 누를 수 없으니 보이는 것만 누른다
  const terms = page.locator('article button[aria-controls]:visible');
  expect(await terms.count()).toBeGreaterThanOrEqual(12);
  for (const term of (await terms.all()).slice(0, 12)) {
    await term.click();
    const box = await page.getByRole('note').boundingBox();
    expect(box?.x).toBeGreaterThanOrEqual(0);
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(360);
    await page.keyboard.press('Escape');
  }
});

test('장의 단계마다 원리 파고들기의 같은 단계로 간다', async ({ page }) => {
  await page.goto(CHAPTER);
  const links = await page
    .getByRole('article')
    .getByRole('link', { name: /원리 파고들기/ })
    .evaluateAll((found) => found.map((link) => link.getAttribute('href') ?? ''));
  expect(links.length).toBeGreaterThan(0);

  await page.goto(`${CHAPTER}/deep`);
  for (const link of links) {
    const [path, id] = link.split('#');
    expect(path).toBe(`${CHAPTER}/deep`);
    await expect(page.locator(`[id="${decodeURIComponent(id)}"]`)).toBeAttached();
  }
});

test('본문의 바깥 링크는 새 창으로, 사이트 안 링크는 그 자리에서 연다', async ({ page }) => {
  for (const path of [CHAPTER, `${CHAPTER}/deep`]) {
    await page.goto(path);
    const links = await page.getByRole('main').evaluate((main) =>
      [...main.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')].map((link) => ({
        href: link.href,
        target: link.target,
      })),
    );
    expect(links.filter((link) => link.target !== '_blank')).toEqual([]);
    if (path.endsWith('/deep')) expect(links.length).toBeGreaterThan(0);
  }
  await page.goto(CHAPTER);
  await expect(
    page
      .getByRole('main')
      .getByRole('link', { name: /원리 파고들기/ })
      .first(),
  ).not.toHaveAttribute('target', '_blank');
});

test('읽던 곳을 기억해 홈과 내 기록에서 바로 돌아간다', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: /이어서 읽기/ })).toHaveCount(0);

  await page.goto(CHAPTER);
  const heading = page.locator('article h2[id]').nth(2);
  await heading.evaluate((element) => element.scrollIntoView());
  const text = (await heading.textContent()) ?? '';
  const stored = () => page.evaluate(() => localStorage.getItem('reading-history'));
  await expect.poll(stored).toContain(text);

  // 다시 열기만 해서는 읽던 곳이 맨 위로 바뀌지 않는다
  await page.goto('/topics');
  await page.goto(CHAPTER);
  await page.goto('/my');
  await page.getByRole('link', { name: new RegExp(text.slice(0, 8)) }).click();
  await expect(heading).toBeInViewport();

  await page.goto('/');
  await page.getByRole('link', { name: /이어서 읽기/ }).click();
  await expect(heading).toBeInViewport();

  await page.goto('/my');
  await page.getByRole('button', { name: '목록 지우기' }).click();
  await expect(page.getByRole('heading', { name: '최근에 본 장' })).toHaveCount(0);
});

test('면접 노트는 로그인하지 않으면 보이지 않고, 서버에 묻지도 않는다', async ({ page }) => {
  let asked = false;
  page.on('request', (request) => {
    if (request.url().includes('/api/study/owner-notes')) asked = true;
  });
  await page.goto('/my/project');
  await expect(page.getByText('smpark 계정으로 로그인한 주인만 볼 수 있어요.')).toBeVisible();
  expect(asked).toBe(false);
});

for (const width of [320, 360, 390]) {
  test(`폭 ${width}에서 화면이 옆으로 넘치지 않는다`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const url of ['/', '/topics', '/must', CHAPTER, '/my', '/my/project']) {
      await page.goto(url);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, url).toBe(0);
    }
  });
}

test('본문 글꼴이 늦게 오면 읽는 도중에 바꾸지 않고, 다음에 열 때 쓴다', async ({ page }) => {
  let release: () => void = () => undefined;
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/*.woff2', async (route) => {
    await held;
    await route.continue();
  });
  const family = () => page.evaluate(() => getComputedStyle(document.body).fontFamily);

  await page.goto('/', { waitUntil: 'commit' });
  await expect(page.locator('html')).toHaveAttribute('data-late-font', '');
  release();
  await page.waitForLoadState('load');
  expect(await family()).not.toContain('notoSans');

  await page.unroute('**/*.woff2');
  await page.reload();
  expect(await family()).toContain('notoSans');
  await expect(page.locator('html')).not.toHaveAttribute('data-late-font');
});
