import { Eyebrow } from '@/shared/ui';
import { ReadingLayout } from '@/widgets/reading-layout';
import { getTopics } from '@content/queries';

import { ProjectNotes } from './ProjectNotes';

// 누구나 열 수 있는 껍데기다. 노트는 로그인한 사람이 주인일 때만 서버가 보내므로 여기에는 내용이 없다
const MyProjectPage = () => {
  const chapterTitles = Object.fromEntries(
    getTopics().flatMap((topic) =>
      topic.chapters.map((chapter) => [
        `${topic.slug}/${chapter.slug}`,
        `${topic.title} ${chapter.order}장. ${chapter.title}`,
      ]),
    ),
  );

  return (
    <ReadingLayout>
      <Eyebrow>my project</Eyebrow>
      <h1 className='mt-2 mb-3 text-3xl font-bold max-sm:text-2xl'>내 프로젝트 면접 노트</h1>
      <ProjectNotes chapterTitles={chapterTitles} />
    </ReadingLayout>
  );
};

export default MyProjectPage;
