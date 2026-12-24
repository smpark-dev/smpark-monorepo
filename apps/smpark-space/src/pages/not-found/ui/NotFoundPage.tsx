import Link from 'next/link';

import { Eyebrow } from '@/shared/ui';
import { ReadingLayout } from '@/widgets/reading-layout';

const NotFoundPage = () => (
  <ReadingLayout>
    <Eyebrow>404</Eyebrow>
    <h1 className='mt-2 mb-3 text-3xl font-bold break-keep max-sm:text-2xl'>
      페이지를 찾을 수 없어요
    </h1>
    <p className='leading-7 text-muted break-keep'>
      주소가 바뀌었거나 잘못 적혔을 수 있어요.{' '}
      <Link href='/topics' className='text-link underline underline-offset-4 hover:text-text'>
        분야 목록에서 찾아보기
      </Link>
    </p>
  </ReadingLayout>
);

export default NotFoundPage;
