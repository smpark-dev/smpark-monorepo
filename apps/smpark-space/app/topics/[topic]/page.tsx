import { notFound } from 'next/navigation';

import { getTopic, getTopics } from '@/entities/study/content';
import TopicPage from '@/pages/topic';

import type { Metadata } from 'next';

interface IProps {
  params: Promise<{ topic: string }>;
}

// 콘텐츠가 모두 빌드 때 정해지므로, 목록에 없는 주소는 404로 처리한다.
export const dynamicParams = false;

export const generateStaticParams = () => getTopics().map((topic) => ({ topic: topic.slug }));

export async function generateMetadata({ params }: IProps): Promise<Metadata> {
  const topic = getTopic((await params).topic);

  return topic ? { title: `${topic.title} | smpark's space`, description: topic.description } : {};
}

const Page = async ({ params }: IProps) => {
  const topic = getTopic((await params).topic);
  if (!topic) notFound();

  return <TopicPage topic={topic} />;
};

export default Page;
