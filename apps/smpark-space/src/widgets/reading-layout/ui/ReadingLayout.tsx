import { Footer } from '@/shared/ui';
import { Header } from '@/widgets/header';

// 노트처럼 긴 글을 읽는 페이지의 공통 틀.
// 기존 디자인(별 배경 위 반투명 패널)을 그대로 쓰되, 글을 읽기 좋게 폭을 제한한다.
export const ReadingLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='min-h-screen py-10 px-4 max-sm:py-4 max-sm:px-2'>
      <div className='bg-transparency-primary max-w-4xl mx-auto'>
        <Header />
        <main className='px-10 pb-6 font-noto max-md:px-6 max-sm:px-4'>{children}</main>
        <Footer />
      </div>
    </div>
  );
};
