import { getSession } from 'next-auth/react';

// 계정 저장을 아직 켜지 않은 서버. 이때는 기기에 저장한다
export class AccountUnavailableError extends Error {}

export class StudyApiError extends Error {
  constructor(readonly status: number) {
    super(`리소스 서버 요청 실패 (${status})`);
  }
}

// 여러 칸이 한꺼번에 저장하다 토큰이 만료돼도 갱신은 한 번만 한다
let refreshing: Promise<unknown> | undefined;
const refreshSession = () => {
  refreshing ??= getSession().finally(() => {
    refreshing = undefined;
  });
  return refreshing;
};

const send = async (url: string, init?: RequestInit): Promise<Response> => {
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
  throw new StudyApiError(response.status);
};

// 우리 서버의 /api/study/… 를 부른다. 토큰이 만료됐으면 한 번 갱신해 다시 보낸다
export const requestStudyApi = async (url: string, init?: RequestInit): Promise<Response> => {
  const response = await send(url, init);
  await check(response);
  return response;
};
