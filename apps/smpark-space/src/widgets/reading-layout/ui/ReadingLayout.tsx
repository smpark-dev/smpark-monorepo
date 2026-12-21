import { Footer } from '@/shared/ui';
import { SiteHeader } from '@/widgets/site-header';

interface IReadingLayoutProps {
  children: React.ReactNode;
  // 넓은 화면에서 오른쪽에 붙는 보조 영역(목차 등)
  aside?: React.ReactNode;
}

// 긴 글을 읽는 페이지의 공통 틀.
// 다크 테마에서는 별 배경이 바깥 여백에만 보이고, 글 영역은 거의 불투명해서 읽기 편하다.
export const ReadingLayout = ({ children, aside }: IReadingLayoutProps) => {
  return (
    <div className='min-h-screen'>
      <SiteHeader withTrack />
      <div className='mx-auto flex max-w-6xl items-start gap-8 px-6 py-10 max-sm:px-3 max-sm:py-4'>
        <main className='min-w-0 flex-1 rounded-2xl border border-border/60 bg-surface px-12 py-10 max-md:px-6 max-sm:px-4'>
          {children}
        </main>
        {aside && <aside className='sticky top-28 w-60 shrink-0 max-lg:hidden'>{aside}</aside>}
      </div>
      <Footer />
    </div>
  );
};
