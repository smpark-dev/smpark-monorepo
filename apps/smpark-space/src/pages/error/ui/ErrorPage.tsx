'use client';

import { useEffect } from 'react';

import { ReadingLayout } from '@/widgets/reading-layout';

interface IErrorPageProps {
  error: Error & { digest?: string };
  // 오류가 난 부분을 다시 그려 본다
  reset: () => void;
}

const ErrorPage = ({ error, reset }: IErrorPageProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ReadingLayout>
      <h1 className='mb-3 text-3xl font-bold break-keep max-sm:text-2xl'>
        화면을 보여 주지 못했어요
      </h1>
      <p className='mb-6 leading-7 text-muted break-keep'>
        잠깐 생긴 문제일 수 있어요. 저장한 기록은 그대로 있습니다.
      </p>
      <button
        type='button'
        onClick={reset}
        className='min-h-11 rounded-full border border-primary px-5 text-[15px] hover:bg-primary/15'
      >
        다시 시도
      </button>
    </ReadingLayout>
  );
};

export default ErrorPage;
