import Link from 'next/link';

import { Footer } from '@/shared/ui';
import { SiteHeader } from '@/widgets/site-header';

// 홈. 공부 기록 서비스를 채워 가는 동안은 간단한 소개와 입구만 둔다.
// 기존 디자인(별 배경 + 반투명 패널)을 그대로 쓴다.
const HomePage = () => {
  return (
    <div className='flex min-h-screen flex-col'>
      <SiteHeader />
      <div className='flex flex-1 items-center justify-center px-4 py-12'>
        <main className='w-full max-w-3xl rounded-2xl border border-border/60 bg-surface/85 px-8 pt-12 text-center max-sm:px-5'>
          <h1 className='mt-0 mb-8 font-josefin text-5xl font-light tracking-[0.2rem] max-md:text-3xl max-xs:text-2xl'>
            smpark&apos;s space
          </h1>
          <p className='text-lg leading-8 text-body break-keep max-md:text-base'>
            면접과 시험 공부를 기초부터 정리하는 공간입니다. 지금은 네트워크부터 채우고 있습니다.
          </p>
          <div className='mt-10 flex flex-wrap justify-center gap-4'>
            <Link
              href='/topics'
              className='inline-block rounded-[30px] border border-primary bg-primary/20 px-8 py-3 text-lg hover:bg-primary/35'
            >
              공부하러 가기
            </Link>
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default HomePage;
