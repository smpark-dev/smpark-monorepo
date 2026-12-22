import { summarize } from './summarize';

const chapter = (slug: string) => ({ slug, title: slug, order: 1, questions: 5 });
const TOPICS = [
  { slug: 'network', title: '네트워크', chapters: [chapter('http'), chapter('tcp-udp')] },
  { slug: 'os', title: '운영체제', chapters: [chapter('deadlock')] },
];
const quiz = JSON.stringify({ at: '2026-01-01', total: 3, first: 3, missed: [] });

describe('내 기록 모으기', () => {
  it('기록이 있는 장만 모으고, 없어진 장의 기록은 뺀다', () => {
    const result = summarize(TOPICS, [
      { topic: 'network', chapter: 'http', item: 'answer:a', value: '답' },
      { topic: 'network', chapter: 'http', item: 'answer:b', value: '답' },
      { topic: 'network', chapter: 'http', item: 'quiz', value: quiz },
      { topic: 'network', chapter: 'gone', item: 'memo', value: '메모' },
    ]);

    expect(result).toHaveLength(1);
    expect(result[0].chapters).toEqual([
      expect.objectContaining({ slug: 'http', answers: 2, questions: 5, hasMemo: false }),
    ]);
    expect(result[0].chapters[0].quiz?.first).toBe(3);
  });
});
