import Link from 'next/link';

import { Footer } from '@/shared/ui';

// 홈. 공부 기록 서비스를 채워 가는 동안은 간단한 소개와 입구만 둔다.
// 기존 디자인(별이 흐르는 배경 + 반투명 패널)은 그대로 쓴다.
const HomePage = () => {
  return (
    <div className='bg-transparency-primary w-[80%] max-w-3xl absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] px-8 pt-12 max-sm:px-5'>
      <main className='text-center'>
        <h1 className='font-josefin text-5xl font-thin mt-0 mb-8 tracking-[0.2rem] max-md:text-3xl max-xs:text-2xl'>
          smpark&apos;s space
        </h1>
        <p className='text-lg leading-8 text-line break-keep max-md:text-base'>
          면접과 시험 공부를 기초부터 정리하는 공간입니다. 지금은 네트워크부터 채우고 있습니다.
        </p>
        <div className='mt-10 flex flex-wrap justify-center gap-4'>
          <Link
            href='/topics'
            className='inline-block px-8 py-3 border border-solid border-primary bg-primary/20 rounded-[30px] text-lg hover:bg-secondary'
          >
            공부하러 가기
          </Link>
          <Link
            href='/login'
            className='inline-block px-8 py-3 border border-solid border-primary rounded-[30px] text-lg hover:bg-secondary'
          >
            로그인
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
