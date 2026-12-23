import { SiteHeader } from '@/widgets/site-header';
import { getTopics } from '@content/queries';

import { ChatDesk } from './ChatDesk';

// 누구나 열 수 있는 껍데기다. 대화는 채팅 서버가 관리자에게만 준다
const MyChatPage = () => {
  const chapterTitles = Object.fromEntries(
    getTopics().flatMap((topic) =>
      topic.chapters.map((chapter) => [
        `/topics/${topic.slug}/${chapter.slug}`,
        `${topic.title} ${chapter.order}장`,
      ]),
    ),
  );

  return (
    <div className='flex h-dvh flex-col'>
      <SiteHeader />
      <main className='mx-auto min-h-0 w-full max-w-6xl flex-1 border-x border-border/60 bg-surface'>
        <ChatDesk url={process.env.SMPARK_RESOURCE_BASE_URI} chapterTitles={chapterTitles} />
      </main>
    </div>
  );
};

export default MyChatPage;
