import { createStudyProxy } from '@/shared/study-api/server/studyProxy';

// 채팅 관리자에게 한 시간짜리 채팅 토큰을 준다. 관리자인지는 리소스 서버가 정한다.
// access 토큰은 브라우저에 주지 않지만, 웹소켓은 브라우저가 직접 열어야 해서 채팅만 되는 토큰을 따로 준다
export const POST = createStudyProxy('/chat/manage/session');
