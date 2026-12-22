import { MetadataRoute } from 'next';

import { getTopics } from '@/entities/study/content';

export default function sitemap(): MetadataRoute.Sitemap {
  // 분야와 챕터 페이지
  const studyPages: MetadataRoute.Sitemap = [
    { url: 'https://smpark.dev/topics', changeFrequency: 'weekly', priority: 0.7 },
    ...getTopics().flatMap((topic) => [
      {
        url: `https://smpark.dev/topics/${topic.slug}`,
        changeFrequency: 'weekly' as const,
        priority: 0.6,
      },
      ...topic.chapters.map((chapter) => ({
        url: `https://smpark.dev/topics/${topic.slug}/${chapter.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })),
    ]),
  ];

  return [
    {
      url: 'https://smpark.dev',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://smpark.dev/login',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    ...studyPages,
  ];
}
