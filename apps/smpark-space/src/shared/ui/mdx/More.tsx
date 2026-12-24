import Link from 'next/link';

// 쉬운 설명을 읽은 자리에서 "원리 파고들기"의 같은 단계로 간다
export const More = ({ href, text }: { href: string; text: string }) => (
  <Link
    href={href}
    className='my-6 flex min-h-11 items-center justify-between gap-4 rounded-xl border border-primary/50 bg-primary/5 px-5 py-3 hover:border-primary'
  >
    <span className='break-keep'>
      <span className='block text-[13px] font-bold text-link'>원리 파고들기</span>
      <span className='text-[15px]'>{text}</span>
    </span>
    <svg aria-hidden='true' width='8' height='12' viewBox='0 0 8 12' className='shrink-0 text-link'>
      <path d='m1 1 6 5-6 5' fill='none' stroke='currentColor' strokeWidth='1.5' />
    </svg>
  </Link>
);
