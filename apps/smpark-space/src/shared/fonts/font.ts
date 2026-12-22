import { Josefin_Sans, Inconsolata } from 'next/font/google';
import localFont from 'next/font/local';

// 본문: Noto Sans KR에서 사이트가 쓰는 글자만 담은 것(만드는 법은 scripts/fonts.mjs).
// fallback: 0.1초까지 기다렸다가 안 오면 기기 글꼴로 보여 준다. 그 뒤에 바뀌는 것은 lateFont.ts가 막는다.
// (optional은 글꼴이 글자보다 먼저 와도 첫 방문에는 쓰지 않아서 고르지 않았다)
export const notoSans = localFont({
  src: [
    { path: './noto/noto-sans-kr-400.woff2', weight: '400' },
    { path: './noto/noto-sans-kr-700.woff2', weight: '700' },
  ],
  display: 'fallback',
  variable: '--font-noto',
  preload: true,
  // 기기 글꼴은 tailwind.config.ts에서 한글이 있는 것으로 고른다
  adjustFontFallback: false,
});
export const josefinSans = Josefin_Sans({
  subsets: ['latin'],
  style: 'normal',
  variable: '--font-josefin',
  preload: true,
});
export const inconsolata = Inconsolata({
  subsets: ['latin'],
  style: 'normal',
  variable: '--font-inconsolata',
  preload: true,
});
