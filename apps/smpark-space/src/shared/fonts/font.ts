import { Noto_Sans_KR, Josefin_Sans, Inconsolata } from 'next/font/google';

// 본문: 한글이 들어가므로 Noto Sans KR. 필요한 글자 범위만 나눠 받는다(preload 끔).
export const notoSans = Noto_Sans_KR({
  weight: ['400', '700'],
  display: 'swap',
  variable: '--font-noto',
  preload: false,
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
