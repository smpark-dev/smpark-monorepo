import { notFound } from 'next/navigation';

import { getChapter, getTopics } from '@/entities/study/content';
import ChapterPage from '@/pages/chapter';

import type { Metadata } from 'next';

interface IProps {
  params: Promise<{ topic: string; chapter: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () =>
  getTopics().flatMap((topic) =>
    topic.chapters.map((chapter) => ({ topic: topic.slug, chapter: chapter.slug })),
  );

export async function generateMetadata({ params }: IProps): Promise<Metadata> {
  const { topic, chapter } = await params;
  const found = getChapter(topic, chapter);

  return found
    ? { title: `${found.chapter.title} | ${found.topic.title}`, description: found.chapter.summary }
    : {};
}

const Page = async ({ params }: IProps) => {
  const { topic, chapter } = await params;
  const found = getChapter(topic, chapter);
  if (!found) notFound();

  return <ChapterPage topic={found.topic} chapter={found.chapter} />;
};

export default Page;
