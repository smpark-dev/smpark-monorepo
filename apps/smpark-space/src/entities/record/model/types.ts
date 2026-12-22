// 어느 장의 기록인지
export interface IChapterRef {
  topic: string;
  chapter: string;
}

// 한 장에 남기는 기록: 질문에 쓴 내 답, 빈칸 채우기 결과, 메모
export type RecordItem = `answer:${string}` | 'quiz' | 'memo';

export interface IStudyRecord extends IChapterRef {
  item: RecordItem;
  value: string;
}

// 기록을 두는 곳: 이 브라우저(device) 또는 smpark 계정(account)
export type RecordPlace = 'device' | 'account';
