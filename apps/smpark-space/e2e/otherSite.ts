import type { Page } from '@playwright/test';

// space가 아닌 사이트. 리액트가 없고, 채팅창을 망가뜨릴 만한 CSS와 엄격한 CSP가 있다
const SHOP = 'https://shop.test/';
export const openShop = async (page: Page, attributes: string, script = '', search = '') => {
  await page.route(`${SHOP}**`, (route) =>
    route.fulfill({
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Security-Policy':
          "default-src 'none'; script-src https://chat.test 'nonce-shop'; style-src 'nonce-shop'; connect-src https://chat.test wss://chat.test",
      },
      body: `<!doctype html><html lang="ko"><head><title>가게</title>
        <style nonce="shop">
          body { letter-spacing: 1em; text-align: center }
          button, textarea { display: none !important }
          section, div { color: red !important; position: static !important }
        </style>
        <script async src="https://chat.test/smpChat/v1/chatService.js" ${attributes}></script></head>
        <body><h1>가게</h1><div id="here"></div>
        <script nonce="shop">
          window.keys = 0;
          document.addEventListener('keydown', () => { window.keys += 1; });
          ${script}
        </script></body></html>`,
    }),
  );
  await page.goto(`${SHOP}${search}`);
};
