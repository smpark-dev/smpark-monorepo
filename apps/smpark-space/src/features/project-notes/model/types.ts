import type { GlossaryEntry } from '@/entities/glossary';

// 리소스 서버의 ownerNoteRepository.ts와 같은 모양
export interface INoteBlock {
  // "솔직하게", "포기한 것" 같은 이름표
  label?: string;
  // 꼬리 질문이면 그 질문
  question?: string;
  text: string;
}

export interface IProjectNote {
  id: string;
  section: string;
  // 이어지는 장('분야/장')
  chapters: string[];
  question: string;
  answer: INoteBlock[];
}

export interface INotebook {
  tip: string;
  overview: { boxes: Array<{ title: string; sub: string; items: string[] }>; steps: string[] };
  sections: Array<{ title: string; lead: string }>;
  terms: GlossaryEntry[];
  notes: IProjectNote[];
}

export interface IProjectNotes {
  owner: boolean;
  // 로그인한 사람 자신의 smpark 아이디(토큰의 sub)
  account: string;
  notebook: INotebook | null;
}
