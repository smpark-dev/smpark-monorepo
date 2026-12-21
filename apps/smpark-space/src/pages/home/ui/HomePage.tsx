import Link from 'next/link';

import { Footer } from '@/shared/ui';

// 공부 기록 서비스로 다시 만드는 동안 보여 줄 임시 홈.
// 기존 디자인(별이 흐르는 배경 + 반투명 패널)은 그대로 쓴다.
const HomePage = () => {
  return (
    <div className='bg-transparency-primary w-[80%] max-w-3xl absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] px-8 pt-12 max-sm:px-5'>
      <main className='text-center'>
        <h1 className='font-josefin text-5xl font-thin mt-0 mb-8 tracking-[0.2rem] max-md:text-3xl max-xs:text-2xl'>
          smpark&apos;s space
        </h1>
        <p className='text-lg leading-8 text-line break-keep max-md:text-base'>
          면접과 시험 공부를 기초부터 정리하는 공간을 준비하고 있습니다.
        </p>
        <Link
          href='/login'
          className='inline-block mt-10 px-8 py-3 border border-solid border-primary rounded-[30px] text-lg hover:bg-secondary'
        >
          로그인
        </Link>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
