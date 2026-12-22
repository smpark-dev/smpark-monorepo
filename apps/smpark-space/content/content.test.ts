import { globSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { glossary } from '@content/glossary';

import { getTopics } from './queries';

// 콘텐츠 파일을 잘못 써도 머지 전에 잡히게 하는 검사.
// 타입(칸이 빠졌는지)은 TypeScript가, 서로 맞는지(겹침·없는 참조·등록 누락)는 이 테스트가 본다.
const CONTENT_DIR = __dirname;

describe('공부 콘텐츠', () => {
  const topics = getTopics();

  it('분야 주소 이름이 겹치지 않는다', () => {
    const slugs = topics.map((topic) => topic.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('콘텐츠 폴더의 모든 분야가 등록돼 있다', () => {
    const folders = readdirSync(CONTENT_DIR, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
    expect(topics.map((topic) => topic.slug).sort()).toEqual(folders);
  });

  describe.each(topics.map((topic) => [topic.slug, topic] as const))('%s', (_slug, topic) => {
    it('챕터 폴더가 모두 등록돼 있고, 주소 이름과 순서가 겹치지 않는다', () => {
      const folders = readdirSync(path.join(CONTENT_DIR, topic.slug), {
        withFileTypes: true,
      }).filter((entry) => entry.isDirectory());
      expect(topic.chapters).toHaveLength(folders.length);

      const slugs = topic.chapters.map((chapter) => chapter.slug);
      const orders = topic.chapters.map((chapter) => chapter.order);
      expect(new Set(slugs).size).toBe(slugs.length);
      expect(new Set(orders).size).toBe(orders.length);
    });

    it.each(topic.chapters.map((chapter) => [chapter.slug, chapter] as const))(
      '%s: 질문 id가 겹치지 않고, 꼬리 질문이 실제 질문을 가리킨다',
      (_chapterSlug, chapter) => {
        const ids = chapter.questions.map((question) => question.id);
        expect(new Set(ids).size).toBe(ids.length);

        expect(chapter.goals.length).toBeGreaterThan(0);

        for (const question of chapter.questions) {
          expect(question.keywords.length).toBeGreaterThan(0);
          for (const followUp of question.followUps ?? []) {
            expect(ids).toContain(followUp);
            expect(followUp).not.toBe(question.id);
          }
        }
      },
    );
  });

  it('노트 본문의 <Term id>가 모두 용어 사전에 있다', () => {
    const missing: string[] = [];

    for (const topic of topics) {
      const topicDir = path.join(CONTENT_DIR, topic.slug);
      const chapterDirs = readdirSync(topicDir, { withFileTypes: true }).filter((entry) =>
        entry.isDirectory(),
      );

      for (const dir of chapterDirs) {
        for (const file of globSync('*.mdx', { cwd: path.join(topicDir, dir.name) })) {
          const note = readFileSync(path.join(topicDir, dir.name, file), 'utf8');
          for (const match of note.matchAll(/<Term id=['"]([^'"]+)['"]/g)) {
            if (!glossary[match[1]]) missing.push(`${topic.slug}/${dir.name}/${file}: ${match[1]}`);
          }
        }
      }
    }

    expect(missing).toEqual([]);
  });
});
