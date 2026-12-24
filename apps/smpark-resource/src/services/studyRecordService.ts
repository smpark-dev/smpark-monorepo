import { ApiError } from '@errors/ApiError';

import type {
  RecordKey,
  StudyRecord,
  StudyRecordRepository,
} from '@repositories/studyRecordRepository';

// 한 칸에 적을 수 있는 글자 수와, 한 사람이 가질 수 있는 기록 수
export const MAX_VALUE_LENGTH = 20_000;
export const MAX_RECORDS_PER_USER = 5_000;

const SLUG = /^[a-z0-9-]{1,80}$/;
const ITEM = /^(memo|quiz|answer:[a-z0-9-]{1,100})$/;

const invalid = (message: string) => new ApiError(400, 'invalid_request', message);

// 밖에서 온 값은 모양을 확인하고 필요한 칸만 꺼낸다(객체가 그대로 DB 조건에 들어가지 않게)
const parseChapter = (input: Record<string, unknown>) => {
  const { topic, chapter } = input;
  if (typeof topic !== 'string' || typeof chapter !== 'string') {
    throw invalid('topic and chapter are required');
  }
  if (!SLUG.test(topic) || !SLUG.test(chapter)) throw invalid('Invalid topic or chapter');
  return { topic, chapter };
};

const parseKey = (input: Record<string, unknown>): RecordKey => {
  const { item } = input;
  if (typeof item !== 'string' || !ITEM.test(item)) throw invalid('Invalid item');
  return { ...parseChapter(input), item };
};

/** 공부 기록(내 답, 빈칸 채우기 결과, 메모). 언제나 토큰 주인(sub)의 것만 다룬다 */
export const createStudyRecordService = (records: StudyRecordRepository) => ({
  // 장을 적지 않으면 모든 기록을 준다
  list(sub: string, query: Record<string, unknown>): Promise<StudyRecord[]> {
    const wantsAll = query.topic === undefined && query.chapter === undefined;
    return records.find(sub, wantsAll ? undefined : parseChapter(query));
  },

  // 빈 글을 저장하면 기록을 지운다
  async save(sub: string, body: unknown): Promise<void> {
    if (typeof body !== 'object' || body === null) throw invalid('Body must be an object');
    const input = body as Record<string, unknown>;
    const key = parseKey(input);
    const { value } = input;
    if (typeof value !== 'string') throw invalid('value must be a string');
    if (value.length > MAX_VALUE_LENGTH) throw invalid('value is too long');

    if (value.trim() === '') {
      await records.remove(sub, key);
      return;
    }
    // 끝없이 쌓지 못하게 막는다. 동시에 오면 몇 개 넘칠 수 있지만, 정확한 수보다 한계가 있다는 것이 중요하다
    if ((await records.count(sub)) >= MAX_RECORDS_PER_USER && !(await records.exists(sub, key))) {
      throw invalid('Too many records');
    }
    await records.save(sub, key, value, new Date());
  },
});

export type StudyRecordService = ReturnType<typeof createStudyRecordService>;
