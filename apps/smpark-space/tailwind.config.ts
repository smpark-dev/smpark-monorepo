import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{ts,tsx,mdx}',
    './mdx-components.tsx',
  ],
  theme: {
    extend: {
      fontFamily: {
        // 글꼴이 늦을 때 보일 기기 글꼴: 애플, 윈도우, 그 밖(안드로이드는 Noto 계열)
        noto: ['var(--font-noto)', 'Apple SD Gothic Neo', 'Malgun Gothic', 'sans-serif'],
        josefin: ['var(--font-josefin)'],
        inconsolata: ['var(--font-inconsolata)'],
      },
      // 색은 globals.css의 테마 변수(--c-*)를 쓴다. 다크·라이트 전환은 <html data-theme>로 한다.
      colors: {
        bg: 'rgb(var(--c-bg) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        'surface-2': 'rgb(var(--c-surface-2) / <alpha-value>)',
        text: 'rgb(var(--c-text) / <alpha-value>)',
        body: 'rgb(var(--c-body) / <alpha-value>)',
        muted: 'rgb(var(--c-muted) / <alpha-value>)',
        border: 'rgb(var(--c-border) / <alpha-value>)',
        primary: 'rgb(var(--c-primary) / <alpha-value>)',
        link: 'rgb(var(--c-link) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        code: 'rgb(var(--c-code) / <alpha-value>)',
        // 질문 단계 표시(두 테마 공통, 글자 대비 4.5:1 이상)
        'level-basic': '#1F6FB0',
        'level-practical': '#E0A84F',
        'level-advanced': '#C0392B',
      },
      screens: {
        'max-2xl': { max: '1535px' },
        'max-xl': { max: '1279px' },
        'max-lg': { max: '1023px' },
        'max-md': { max: '767px' },
        'max-sm': { max: '639px' },
        'max-xs': { max: '479px' },
        'max-xxs': { max: '319px' },
      },
      animation: {
        'menu-slide': 'menuSlide 200ms ease-out',
        'rotate-y-90': 'rotateY90 700ms linear',
        'rotate-y-0': 'rotateY0 1000ms linear',
      },
      keyframes: {
        menuSlide: {
          from: { transform: 'translateX(100px)' },
          to: { transform: 'translateX(0px)' },
        },
        rotateY90: {
          from: { transform: 'rotateY(0deg)' },
          to: { transform: 'rotateY(90deg)' },
        },
        rotateY0: {
          from: { transform: 'rotateY(90deg)' },
          to: { transform: 'rotateY(0deg)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
