import { createStudyProxy } from '@/shared/study-api/server/studyProxy';

// 로그인한 방문자의 대화를 계정과 잇는다. 답이 오면 인증 서버가 가입한 이메일로 알린다.
// 이메일은 space도 채팅 서버도 받지 않는다
export const PUT = createStudyProxy('/chat/room/account');
