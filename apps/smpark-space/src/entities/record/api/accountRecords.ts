import { requestStudyApi } from '@/shared/study-api';

import type { IChapterRef, IStudyRecord } from '../model/types';

const ENDPOINT = '/api/study/records';
// 페이지를 닫을 때도 끝까지 보내는 keepalive 요청은 본문이 64KB를 넘으면 실패한다
const KEEPALIVE_LIMIT = 60_000;

export const listAccountRecords = async (chapter?: IChapterRef): Promise<IStudyRecord[]> => {
  const query = chapter ? `?${new URLSearchParams({ ...chapter })}` : '';
  const response = await requestStudyApi(`${ENDPOINT}${query}`);
  return (await response.json()).records;
};

export const saveAccountRecord = async ({ topic, chapter, item, value }: IStudyRecord) => {
  const body = JSON.stringify({ topic, chapter, item, value });
  await requestStudyApi(ENDPOINT, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: new Blob([body]).size < KEEPALIVE_LIMIT,
  });
};
