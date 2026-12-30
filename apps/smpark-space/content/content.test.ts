import { existsSync, globSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

import { glossary } from '@content/glossary';

import { getTopics } from './queries';

// 콘텐츠 파일을 잘못 써도 머지 전에 잡히게 하는 검사.
// 타입(칸이 빠졌는지)은 TypeScript가, 서로 맞는지(겹침·없는 참조·등록 누락)는 이 테스트가 본다.
const CONTENT_DIR = __dirname;

// 제목에 붙는 id를 만드는 법(rehype-slug와 같다): 기호를 빼고 빈칸을 -로 바꾼다
const toId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replaceAll(' ', '-');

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
          // 꼭 나옴은 자주 나옴 가운데 고른 것이고, 꼬리 질문까지 준비하게 한다
          if (question.must) {
            expect(question.frequent).toBe(true);
            expect(question.followUps?.length).toBeGreaterThan(0);
          }
          for (const followUp of question.followUps ?? []) {
            expect(ids).toContain(followUp);
            expect(followUp).not.toBe(question.id);
          }
        }
      },
    );
  });

  it('원리 파고들기로 가는 링크가 실제 제목을 가리킨다', () => {
    const broken: string[] = [];

    for (const file of globSync('*/*/note.mdx', { cwd: CONTENT_DIR })) {
      const deepFile = path.join(CONTENT_DIR, path.dirname(file), 'deep.mdx');
      const note = readFileSync(path.join(CONTENT_DIR, file), 'utf8');
      const links = [...note.matchAll(/<More\s+href=['"]([^'"#]+)#([^'"]+)['"]/g)];
      if (!existsSync(deepFile)) {
        if (links.length > 0) broken.push(`${file}: deep.mdx가 없음`);
        continue;
      }
      const slug = file.split('/')[1].replace(/^\d+-/, '');
      const headings = [...readFileSync(deepFile, 'utf8').matchAll(/^#{2,3} (.+)$/gm)];
      const ids = headings.map(([, heading]) => toId(heading));

      expect(links.length).toBeGreaterThan(0);
      for (const [, href, id] of links) {
        if (!ids.includes(id) || !href.endsWith(`/${slug}/deep`)) broken.push(`${file}: #${id}`);
      }
    }

    expect(broken).toEqual([]);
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
