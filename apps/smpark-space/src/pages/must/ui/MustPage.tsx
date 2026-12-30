import Link from 'next/link';

import { Eyebrow } from '@/shared/ui';
import { ReadingLayout } from '@/widgets/reading-layout';
import { getMustQuestions } from '@content/queries';

import { MustQuestion } from './MustQuestion';

// 여러 장에 흩어진 "꼭 나옴" 질문을 한곳에 모아, 면접 직전에 집중해서 보게 한다.
// 질문이 많아 브라우저로 데이터를 보내지 않도록 서버에서만 그린다. 접고 펴기는 details가 맡는다
const MustPage = () => {
  const groups = getMustQuestions();
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <ReadingLayout>
      <nav aria-label='현재 위치' className='text-sm text-muted'>
        <Link href='/topics' className='hover:text-link'>
          분야
        </Link>
        <span aria-hidden='true'> › </span>
        <span>꼭 나오는 질문</span>
      </nav>
      <Eyebrow className='mt-6'>must know</Eyebrow>
      <h1 className='mt-2 mb-3 text-3xl font-bold break-keep max-sm:text-2xl'>꼭 나오는 질문</h1>
      <p className='leading-7 text-muted break-keep'>
        개발자 면접에서 되풀이해 나오는 기본 질문 {total}개를 골랐습니다. 먼저 소리 내어 답해 보고
        모범 답안과 비교하세요. 꼬리 질문까지 답할 수 있으면 그 질문은 끝난 것입니다.
      </p>

      <nav aria-label='분야로 가기' className='mt-6'>
        <ul className='flex flex-wrap gap-2'>
          {groups.map(({ topic, items }) => (
            <li key={topic.slug}>
              <a
                href={`#${topic.slug}`}
                className='inline-flex min-h-11 items-center rounded-full border border-border px-4 text-[15px] hover:border-primary'
              >
                {topic.title}
                <span className='ml-2 text-sm text-muted'>{items.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {groups.map(({ topic, items }) => (
        <section key={topic.slug} aria-labelledby={topic.slug} className='mt-14'>
          <h2 id={topic.slug} className='scroll-mt-24 mb-4 text-2xl font-bold'>
            {topic.title}
          </h2>
          <ul className='flex flex-col gap-4'>
            {items.map(({ chapter, question }) => (
              <li key={`${chapter.slug}/${question.id}`}>
                <MustQuestion topicSlug={topic.slug} chapter={chapter} question={question} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </ReadingLayout>
  );
};

export default MustPage;
