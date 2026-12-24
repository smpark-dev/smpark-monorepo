import { createStudyProxy } from '@/shared/study-api/server/studyProxy';

// 로그인한 방문자의 대화를 계정과 잇는다. 답이 오면 인증 서버가 로그인한 이메일로 알린다.
// 브라우저는 방의 토큰만 보낸다. 누구이고 어느 이메일인지는 서버가 쿠키에서 꺼낸다
export const PUT = createStudyProxy('/chat/room/account', { withEmail: true });
