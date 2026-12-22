import type { Db } from 'mongodb';

// 답의 한 문단. 꼬리 질문이면 question이, "솔직하게" 같은 이름표가 있으면 label이 붙는다
export type NoteBlock = { label?: string; question?: string; text: string };
// chapters는 이 질문과 이어지는 장('분야/장'). 비어 있으면 모아 보는 화면에만 나온다
export type OwnerNote = {
  id: string;
  section: string;
  chapters: string[];
  question: string;
  answer: NoteBlock[];
};

// chapter는 이 용어를 자세히 다루는 장('분야/장')
export type NoteTerm = {
  term: string;
  en?: string;
  reading?: string;
  plain: string;
  example?: string;
  chapter?: string;
};

export type OwnerNotebook = {
  tip: string;
  overview: { boxes: Array<{ title: string; sub: string; items: string[] }>; steps: string[] };
  sections: Array<{ title: string; lead: string }>;
  terms: NoteTerm[];
  notes: OwnerNote[];
};

export interface OwnerNoteRepository {
  find(sub: string): Promise<OwnerNotebook | null>;
  replace(sub: string, notebook: OwnerNotebook, updatedAt: Date): Promise<void>;
}

// 문서 하나에 모두 담는다. 한 번에 바뀌므로 옛것과 새것이 섞인 순간이 없다
export const createMongoOwnerNoteRepository = (db: Db): OwnerNoteRepository => {
  const collection = db.collection<{ _id: string; notebook: OwnerNotebook; updatedAt: Date }>(
    'owner_notes',
  );
  return {
    async find(sub) {
      return (await collection.findOne({ _id: sub }))?.notebook ?? null;
    },
    async replace(sub, notebook, updatedAt) {
      await collection.replaceOne({ _id: sub }, { notebook, updatedAt }, { upsert: true });
    },
  };
};
