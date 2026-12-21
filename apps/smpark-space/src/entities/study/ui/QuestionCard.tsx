import { levelLabel } from '../lib/levels';

import type { Question } from '../model/types';

interface IQuestionCardProps {
  question: Question;
  // 꼬리 질문 id → 질문 문장(같은 챕터 안에서 찾아 넘긴다)
  followUpTitles: Record<string, string>;
}

// 질문 하나. 모범 답안은 <details>로 가려 두고, 직접 답해 본 뒤 펼쳐 본다.
export const QuestionCard = ({ question, followUpTitles }: IQuestionCardProps) => {
  return (
    <article
      id={question.id}
      className='scroll-mt-6 border border-white/15 rounded-lg p-5 max-sm:p-4'
    >
      <div className='flex flex-wrap gap-2 mb-3 text-sm'>
        <span className='border border-white/30 rounded-full px-3 py-0.5'>
          {levelLabel(question.level)}
        </span>
        {question.frequent && (
          <span className='bg-secondary/20 text-[#ffb1ae] rounded-full px-3 py-0.5 font-bold'>
            자주 나옴
          </span>
        )}
      </div>
      <h3 className='text-lg font-bold leading-8 break-keep'>{question.question}</h3>

      <details className='mt-4 group'>
        <summary className='cursor-pointer select-none inline-block border border-primary rounded-[30px] px-5 py-2 hover:bg-secondary'>
          <span className='group-open:hidden'>모범 답안 보기</span>
          <span className='hidden group-open:inline'>모범 답안 접기</span>
        </summary>

        <div className='mt-5 flex flex-col gap-5'>
          <div>
            {question.answer.split('\n\n').map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className='my-3 leading-8 text-[#dedee2] break-keep'>
                {paragraph}
              </p>
            ))}
          </div>

          <div>
            <p className='mb-2 text-sm font-bold text-line'>핵심 키워드 — 내 답에 들어 있었나?</p>
            <ul className='flex flex-wrap gap-2'>
              {question.keywords.map((keyword) => (
                <li key={keyword} className='bg-primary/20 rounded-md px-2.5 py-1 text-sm'>
                  {keyword}
                </li>
              ))}
            </ul>
          </div>

          {question.myProject && (
            <div>
              <p className='mb-1 text-sm font-bold text-line'>내 프로젝트에서는</p>
              <p className='leading-7 text-[#dedee2] break-keep'>{question.myProject}</p>
            </div>
          )}

          {question.followUps && question.followUps.length > 0 && (
            <div>
              <p className='mb-1 text-sm font-bold text-line'>꼬리 질문</p>
              <ul className='list-disc pl-6 leading-8'>
                {question.followUps.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className='text-primary underline underline-offset-4 hover:text-secondary'
                    >
                      {followUpTitles[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {question.sources && question.sources.length > 0 && (
            <div>
              <p className='mb-1 text-sm font-bold text-line'>근거</p>
              <ul className='list-disc pl-6 leading-7 text-sm'>
                {question.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target='_blank'
                      rel='noreferrer'
                      className='text-primary underline underline-offset-4 hover:text-secondary'
                    >
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </details>
    </article>
  );
};
