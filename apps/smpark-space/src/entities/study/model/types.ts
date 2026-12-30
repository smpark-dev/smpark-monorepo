import type { MDXContent } from 'mdx/types';

// 질문 단계: 기초 → 실무 → 심화
export type QuestionLevel = 'basic' | 'practical' | 'advanced';

// 챕터 중요도: 필수(면접 단골, 꼭 알아야 함) → 자주 나옴 → 알아 두면 좋음
export type ChapterImportance = 'core' | 'frequent' | 'good';

export interface Source {
  title: string;
  url: string;
}

export interface Question {
  // 챕터 안에서 겹치지 않는 영어 id. 주소의 #id로도 쓴다.
  id: string;
  level: QuestionLevel;
  // 면접에 자주 나오는 질문인지
  frequent?: boolean;
  // 그중에서도 꼭 준비할 질문. /must에 모아 보여 준다. 꼬리 질문이 하나는 있어야 한다
  must?: boolean;
  question: string;
  // 모범 답안. 빈 줄로 문단을 나눈다.
  answer: string;
  // 답에 꼭 들어가야 할 핵심 키워드(스스로 채점할 때 기준)
  keywords: string[];
  // 꼬리 질문: 같은 챕터의 질문 id
  followUps?: string[];
  sources?: Source[];
}

// 장의 "원리 파고들기": 실제 패킷·코드·측정값으로 보는 글
export interface ChapterDeep {
  summary: string;
  minutes: number;
  Note: MDXContent;
}

export interface Chapter {
  // 주소에 쓰는 이름(예: web-request)
  slug: string;
  // 분야 안에서의 순서(1장, 2장 …)
  order: number;
  title: string;
  summary: string;
  // 중요도. 목록과 챕터 위쪽에 표시해서 무엇부터 읽을지 고르게 한다
  importance: ChapterImportance;
  // "이 장을 읽으면" 할 수 있게 되는 것
  goals: string[];
  // 읽는 데 걸리는 시간(분)
  minutes: number;
  // 미리 알아야 할 것. 없으면 "없음"으로 보인다
  prerequisites?: string;
  // 노트 본문(MDX)
  Note: MDXContent;
  // 원리 파고들기. 아직 쓰지 않은 장에는 없다
  deep?: ChapterDeep;
  questions: Question[];
}

export interface Topic {
  slug: string;
  title: string;
  description: string;
  chapters: Chapter[];
}
