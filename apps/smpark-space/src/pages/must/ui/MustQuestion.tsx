import Link from 'next/link';

import type { Chapter, Question } from '@/entities/study';

interface IMustQuestionProps {
  topicSlug: string;
  chapter: Chapter;
  question: Question;
}

// 질문 하나: 질문과 꼬리 질문은 늘 보이고, 답은 눌러야 보인다
export const MustQuestion = ({ topicSlug, chapter, question }: IMustQuestionProps) => {
  const chapterUrl = `/topics/${topicSlug}/${chapter.slug}`;
  const followUps = chapter.questions.filter((item) => question.followUps?.includes(item.id));

  return (
    <article className='rounded-2xl border border-border bg-surface-2/60 p-6 max-sm:p-4'>
      <p className='text-sm text-muted break-keep'>
        {chapter.order}장. {chapter.title}
      </p>
      <h3 className='mt-1 text-xl font-bold leading-8 break-keep'>{question.question}</h3>

      <p className='mt-4 text-sm font-bold text-accent'>꼬리 질문</p>
      <ul className='list-disc pl-5 leading-7 text-body'>
        {followUps.map((item) => (
          <li key={item.id} className='py-1 break-keep'>
            <Link
              href={`${chapterUrl}#${item.id}`}
              prefetch={false}
              className='underline decoration-muted/50 underline-offset-4 hover:text-link'
            >
              {item.question}
            </Link>
          </li>
        ))}
      </ul>

      <details className='group mt-3 border-t border-border/60'>
        <summary className='flex min-h-11 cursor-pointer items-center text-[15px] font-bold text-link'>
          <span className='group-open:hidden'>모범 답안 보기</span>
          <span className='hidden group-open:inline'>모범 답안 접기</span>
        </summary>
        {question.answer.split('\n\n').map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className='my-3 leading-8 text-body break-keep'>
            {paragraph}
          </p>
        ))}
        <p className='mt-4 mb-2 text-sm font-bold text-muted'>핵심 키워드</p>
        <ul className='flex flex-wrap gap-2'>
          {question.keywords.map((keyword) => (
            <li key={keyword} className='rounded-md bg-primary/15 px-2.5 py-1 text-sm'>
              {keyword}
            </li>
          ))}
        </ul>
        <Link
          href={`${chapterUrl}#${question.id}`}
          prefetch={false}
          className='mt-3 inline-flex min-h-11 items-center text-[15px] text-link underline underline-offset-4'
        >
          이 장에서 내 답 써 보기
        </Link>
      </details>
    </article>
  );
};
