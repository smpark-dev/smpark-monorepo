import { requestStudyApi } from '@/shared/study-api';

/** 지금 대화를 로그인한 smpark 계정과 잇는다. 답 메일을 그만 받겠다고 한 대화면 false */
export const linkChatAccount = async (roomToken: string): Promise<boolean> => {
  const response = await requestStudyApi('/api/chat/account', {
    method: 'PUT',
    body: JSON.stringify({ roomToken }),
  });
  return ((await response.json()) as { linked: boolean }).linked;
};
