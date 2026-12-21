import Link from 'next/link';

import { countQuestions, getTopics } from '@/entities/study';
import { Eyebrow, Footer } from '@/shared/ui';
import { SiteHeader } from '@/widgets/site-header';

// 홈: smpark-login 화면처럼 왼쪽은 어두운 우주 브랜드 영역, 오른쪽은 공부를 시작하는 영역.
// 브랜드 영역은 밝은 테마에서도 어둡게 둔다(보는 곳은 우주, 일하는 곳은 차분하게).
const HomePage = () => {
  const topics = getTopics();

  return (
    <div className='flex min-h-screen flex-col'>
      <SiteHeader />
      <div className='mx-auto grid w-full max-w-6xl grid-cols-2 items-start gap-6 px-6 py-10 max-md:grid-cols-1 max-sm:px-3 max-sm:py-4'>
        <section
          aria-labelledby='home-title'
          className='flex min-h-[520px] flex-col justify-between gap-10 rounded-2xl bg-gradient-to-b from-[#2a2f3a] to-[#05060a] p-10 text-[#f5f5f6] max-sm:p-6'
        >
          {/* 이 영역은 밝은 테마에서도 어두우므로, 다크 테마의 밝은 파랑을 고정해 대비를 지킨다 */}
          <Eyebrow className='!text-[#5FB0EA]'>study record</Eyebrow>
          <div>
            <h1
              id='home-title'
              className='font-josefin text-5xl font-light uppercase leading-tight tracking-[0.3rem] max-lg:text-4xl max-sm:text-3xl'
            >
              smpark&apos;s
              <br />
              study space
            </h1>
            <p className='mt-6 text-lg leading-8 text-[#d6d6dc] break-keep'>
              면접과 시험 공부를 기초부터 정리하는 공간입니다.
            </p>
          </div>
          <p className='text-[15px] italic leading-7 text-[#bdbdbd] underline decoration-[#bdbdbd]/40 underline-offset-[6px]'>
            우리는 홀로 빛나면서
            <br />
            동시에 다 같이 빛난다
          </p>
        </section>

        <section
          aria-labelledby='home-topics'
          className='rounded-2xl border border-border/60 bg-surface p-10 max-sm:p-6'
        >
          <Eyebrow>start here</Eyebrow>
          <h2 id='home-topics' className='mt-2 mb-2 text-2xl font-bold'>
            어디부터 공부할까요?
          </h2>
          <p className='mb-6 leading-7 text-muted break-keep'>
            챕터 노트를 읽고, 단계별 질문에 내 말로 답해 보세요. 지금은 네트워크부터 채우고
            있습니다.
          </p>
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
          <p className='mt-6 text-sm text-muted break-keep'>
            운영체제, JavaScript, 프론트엔드, 백엔드는 차례로 추가됩니다.
          </p>
        </section>
      </div>
      <div className='flex-1' />
      <Footer />
    </div>
  );
};

export default HomePage;
