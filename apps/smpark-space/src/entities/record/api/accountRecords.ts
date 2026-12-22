import { getSession } from 'next-auth/react';

import type { IChapterRef, IStudyRecord } from '../model/types';

const ENDPOINT = '/api/study/records';
// 페이지를 닫을 때도 끝까지 보내는 keepalive 요청은 본문이 64KB를 넘으면 실패한다
const KEEPALIVE_LIMIT = 60_000;

// 계정 저장을 아직 켜지 않은 서버. 이때는 기기에 저장한다
export class AccountUnavailableError extends Error {}

// 여러 칸이 한꺼번에 저장하다 토큰이 만료돼도 갱신은 한 번만 한다
let refreshing: Promise<unknown> | undefined;
const refreshSession = () => {
  refreshing ??= getSession().finally(() => {
    refreshing = undefined;
  });
  return refreshing;
};

const request = async (url: string, init?: RequestInit): Promise<Response> => {
  const first = await fetch(url, init);
  if (first.status !== 401) return first;
  // access 토큰이 만료됐다. 세션을 다시 읽으면 서버가 토큰을 갱신해 쿠키에 담아 준다
  await refreshSession();
  return fetch(url, init);
};

const check = async (response: Response) => {
  if (response.ok) return;
  const body = await response.json().catch(() => ({}));
  if (body.error === 'not_configured') throw new AccountUnavailableError();
  throw new Error(`공부 기록 요청 실패 (${response.status})`);
};

export const listAccountRecords = async (chapter?: IChapterRef): Promise<IStudyRecord[]> => {
  const query = chapter ? `?${new URLSearchParams({ ...chapter })}` : '';
  const response = await request(`${ENDPOINT}${query}`);
  await check(response);
  return (await response.json()).records;
};

export const saveAccountRecord = async ({ topic, chapter, item, value }: IStudyRecord) => {
  const body = JSON.stringify({ topic, chapter, item, value });
  const response = await request(ENDPOINT, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: new Blob([body]).size < KEEPALIVE_LIMIT,
  });
  await check(response);
};
