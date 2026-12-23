import { AccountUnavailableError, requestStudyApi, StudyApiError } from '@/shared/study-api';

const FORBIDDEN = 403;

/** 채팅 토큰을 받는다. 채팅 관리자가 아니거나 채팅이 꺼져 있으면 undefined */
export const openChatSession = async (): Promise<string | undefined> => {
  try {
    const response = await requestStudyApi('/api/chat/session', { method: 'POST' });
    return ((await response.json()) as { token: string }).token;
  } catch (error) {
    if (error instanceof AccountUnavailableError) return undefined;
    if (error instanceof StudyApiError && error.status === FORBIDDEN) return undefined;
    throw error;
  }
};
