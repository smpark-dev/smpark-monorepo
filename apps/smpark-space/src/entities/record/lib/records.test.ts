import { listDeviceRecords, saveDeviceRecord } from './deviceRecords';
import { parseQuizResult } from './quizResult';

import type { IStudyRecord } from '../model/types';

const memoryStorage = (initial: string | null = null) => {
  let saved = initial;
  return {
    getItem: () => saved,
    setItem: (_key: string, value: string) => {
      saved = value;
    },
  };
};
const HTTP: IStudyRecord = { topic: 'network', chapter: 'http', item: 'answer:get', value: '답' };

describe('기기에 두는 기록', () => {
  it('저장하고, 같은 칸은 덮어쓰고, 빈 글이면 지운다', () => {
    const storage = memoryStorage();
    saveDeviceRecord(HTTP, storage);
    saveDeviceRecord({ ...HTTP, value: '고친 답' }, storage);
    saveDeviceRecord({ ...HTTP, chapter: 'tcp-udp' }, storage);

    expect(listDeviceRecords({ topic: 'network', chapter: 'http' }, storage)).toEqual([
      { ...HTTP, value: '고친 답' },
    ]);
    expect(listDeviceRecords(undefined, storage)).toHaveLength(2);

    saveDeviceRecord({ ...HTTP, value: ' ' }, storage);
    expect(listDeviceRecords({ topic: 'network', chapter: 'http' }, storage)).toEqual([]);
  });

  it.each(['{깨진 글', 'null', '{"a":1}', '[1, null, {"topic":"x"}]'])(
    '내용이 깨졌으면(%s) 기록이 없는 것으로 본다',
    (broken) => {
      expect(listDeviceRecords(undefined, memoryStorage(broken))).toEqual([]);
    },
  );
});

describe('빈칸 채우기 결과 읽기', () => {
  it('저장한 모양 그대로 돌려준다', () => {
    const result = { at: '2026-01-01', total: 3, first: 2, missed: [{ id: 'a', answer: 'DNS' }] };
    expect(parseQuizResult(JSON.stringify(result))).toEqual(result);
  });

  it.each([
    undefined,
    '',
    '{',
    'null',
    '{"total":3}',
    '{"at":"","total":1,"first":1,"missed":[1]}',
  ])('모양이 다르면(%s) 없는 것으로 본다', (value) => {
    expect(parseQuizResult(value)).toBeNull();
  });
});
