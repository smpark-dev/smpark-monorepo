import Link from 'next/link';

import { ContinueReading } from '@/features/reading-history';
import { Eyebrow, Footer } from '@/shared/ui';
import { SiteHeader } from '@/widgets/site-header';
import { countQuestions, getTopics } from '@content/queries';

import { HomeTitle } from './HomeTitle';

// 홈: smpark-login 화면처럼 왼쪽은 브랜드 영역, 오른쪽은 공부를 시작하는 영역.
// 브랜드 영역은 반투명해서 뒤의 별이나 햇빛이 비친다. 색은 테마를 따른다(brand-panel은 globals.css).
const HomePage = () => {
  const topics = getTopics();

  return (
    <div className='flex min-h-screen flex-col'>
      <SiteHeader />
      <main className='mx-auto grid w-full max-w-6xl grid-cols-2 items-start gap-6 px-6 py-10 max-lg:grid-cols-1 max-sm:px-3 max-sm:py-4'>
        <section
          aria-labelledby='home-title'
          className='flex min-h-[380px] flex-col justify-between gap-8 max-sm:min-h-[300px] brand-panel rounded-2xl border border-border/60 p-10 antialiased max-sm:p-6'
        >
          {/* antialiased: 맥은 어두운 바탕의 밝은 글자를 두껍게 그린다. 볼드처럼 보이지 않게 끈다 */}
          <Eyebrow>study record</Eyebrow>
          <div>
            <HomeTitle id='home-title' />
            <p className='mt-4 text-base leading-7 text-body break-keep'>
              배운 것을 잊지 않도록, 기초부터 다져 두는 공간입니다.
            </p>
            <ContinueReading />
          </div>
          <p className='text-[13px] italic leading-6 text-muted underline decoration-muted/40 underline-offset-[6px]'>
            우리는 홀로 빛나면서
            <br />
            동시에 다 같이 빛난다
          </p>
        </section>

        <section
          aria-labelledby='home-topics'
          className='rounded-2xl border border-border/60 bg-surface/85 p-10 max-sm:p-6'
        >
          <Eyebrow>start here</Eyebrow>
          <h2 id='home-topics' className='mt-2 mb-2 text-2xl font-bold'>
            어디부터 공부할까요?
          </h2>
          <p className='mb-6 leading-7 text-muted break-keep'>
            챕터 노트를 읽고, 단계별 질문에 내 말로 답해 보세요. 분야마다 필수 장부터 읽으면 됩니다.
          </p>
          <Link
            href='/must'
            className='mb-3 block rounded-xl border border-accent bg-surface-2/60 p-5 hover:border-primary'
          >
            <span className='block text-lg font-bold'>꼭 나오는 질문만 모아 보기</span>
            <span className='mt-2 block leading-7 text-body break-keep'>
              면접이 가깝다면 여기부터. 분야별 단골 질문과 꼬리 질문을 한곳에 모았습니다.
            </span>
          </Link>
          <ul className='flex flex-col gap-3'>
            {topics.map((topic) => (
              <li key={topic.slug}>
                <Link
                  href={`/topics/${topic.slug}`}
                  className='block rounded-xl border border-border bg-surface-2/60 p-5 hover:border-primary'
                >
                  <span className='block text-lg font-bold'>{topic.title}</span>
                  <span className='mt-1 block text-sm text-muted'>
                    챕터 {topic.chapters.length}개 · 질문 {countQuestions(topic)}개
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className='mt-6 text-sm text-muted break-keep'>분야마다 장은 계속 늘어납니다.</p>
        </section>
      </main>
      <div className='flex-1' />
      <Footer />
    </div>
  );
};

export default HomePage;
