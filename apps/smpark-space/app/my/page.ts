import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "내 기록 | smpark's space",
  description: '내가 쓴 답과 빈칸 채우기 결과를 모아 봅니다.',
  // 사람마다 다른 내용이라 검색에 나올 필요가 없다
  robots: { index: false },
};

export { default } from '@/pages/my';
