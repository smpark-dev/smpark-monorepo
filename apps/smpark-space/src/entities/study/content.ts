// 모든 장의 데이터를 읽는 입구. 서버 컴포넌트에서만 쓴다('use client' 파일에서 부르면 모두 브라우저로 간다)
export { countQuestions, getChapter, getTopic, getTopics } from './lib/queries';
