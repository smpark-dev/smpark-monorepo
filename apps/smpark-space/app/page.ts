import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "smpark's space",
  description: '당연하게 쓰던 것들을 기초부터 다시 다지는 smpark의 공부 기록 공간입니다.',
  keywords: ['면접 준비', '네트워크', '운영체제', 'JavaScript', '백엔드', '프론트엔드'],
  metadataBase: new URL('https://smpark.dev'),
  openGraph: {
    title: "smpark's space",
    description: '당연하게 쓰던 것들을 기초부터 다시 다지는 공부 기록 공간입니다.',
  },
};

export { default } from '@/pages/home';
