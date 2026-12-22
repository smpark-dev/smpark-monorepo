// 브라우저에서도 쓰는 것만 내보낸다. 모든 장의 데이터를 읽는 함수는 '@/entities/study/content'에 따로 둔다.
// 여기에 함께 두면 글자 하나를 가져온 클라이언트 컴포넌트가 모든 장를 브라우저로 내려보낸다.
export type {
  Chapter,
  ChapterImportance,
  Question,
  QuestionLevel,
  Source,
  Topic,
} from './model/types';
export { IMPORTANCE, LEVELS, levelLabel } from './lib/levels';
