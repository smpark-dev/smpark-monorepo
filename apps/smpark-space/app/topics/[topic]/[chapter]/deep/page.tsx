import { notFound } from 'next/navigation';

import { DeepPage } from '@/pages/chapter';
import { getChapter, getTopics } from '@content/queries';

import type { Metadata } from 'next';

interface IProps {
  params: Promise<{ topic: string; chapter: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () =>
  getTopics().flatMap((topic) =>
    topic.chapters
      .filter((chapter) => chapter.deep)
      .map((chapter) => ({ topic: topic.slug, chapter: chapter.slug })),
  );

export async function generateMetadata({ params }: IProps): Promise<Metadata> {
  const { topic, chapter } = await params;
  const found = getChapter(topic, chapter);

  return found?.chapter.deep
    ? {
        title: `원리 파고들기: ${found.chapter.title} | ${found.topic.title}`,
        description: found.chapter.deep.summary,
      }
    : {};
}

const Page = async ({ params }: IProps) => {
  const { topic, chapter } = await params;
  const found = getChapter(topic, chapter);
  if (!found?.chapter.deep) notFound();

  return <DeepPage topic={found.topic} chapter={found.chapter} deep={found.chapter.deep} />;
};

export default Page;
