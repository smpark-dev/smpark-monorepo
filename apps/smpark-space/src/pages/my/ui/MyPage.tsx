import { ChatManagerLink } from '@/features/chat';
import { ProjectNotesLink } from '@/features/project-notes';
import { RecentChapters } from '@/features/reading-history';
import { Eyebrow } from '@/shared/ui';
import { ReadingLayout } from '@/widgets/reading-layout';
import { getTopics } from '@content/queries';

import { RecordList } from './RecordList';

const MyPage = () => {
  // 브라우저에는 이름과 질문 수만 보낸다(노트 본문까지 보내지 않게)
  const topics = getTopics().map(({ slug, title, chapters }) => ({
    slug,
    title,
    chapters: chapters.map((chapter) => ({
      slug: chapter.slug,
      title: chapter.title,
      order: chapter.order,
      questions: chapter.questions.length,
    })),
  }));

  return (
    <ReadingLayout>
      <Eyebrow>my records</Eyebrow>
      <h1 className='mt-2 mb-3 text-3xl font-bold max-sm:text-2xl'>내 기록</h1>
      <ProjectNotesLink />
      <ChatManagerLink
        url={process.env.SMPARK_RESOURCE_BASE_URI}
        clientId={process.env.SPACE_SMPARK_CLIENT_ID}
      />
      <RecentChapters />
      <RecordList topics={topics} />
    </ReadingLayout>
  );
};

export default MyPage;
