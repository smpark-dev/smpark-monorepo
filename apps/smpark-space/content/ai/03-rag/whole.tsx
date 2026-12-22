import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '시험 전에 미리',
    next: '질문이 오면',
    rows: [
      {
        chain: true,
        parts: [
          { title: '카드로 자르기', tag: '청크' },
          { title: '뜻을 숫자로', tag: '임베딩' },
          { title: '모아 둔다', tag: '벡터 DB', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '카드 찾기: 검색',
    next: '찾은 카드를 펴 놓고',
    rows: [
      {
        parts: [
          { title: '뜻이 가까운 것', tag: '벡터 검색' },
          { title: '같은 단어가 있는 것', tag: '키워드 검색' },
        ],
      },
      {
        parts: [
          {
            title: '볼 권한이 없는 카드는 뺀다',
            tag: '권한 확인',
            text: '꺼낼 때부터',
            tone: 'accent',
          },
          { title: '다시 줄 세운다', tag: '재정렬', text: '더 맞는 것을 앞으로' },
        ],
      },
    ],
  },
  {
    title: '보고 답 쓰기: 생성',
    rows: [
      {
        chain: true,
        parts: [
          { title: '카드 + 질문', tag: '프롬프트' },
          { title: '카드 안에서만', tag: 'LLM', text: '없으면 없다고' },
          { title: '어느 카드인지', tag: '출처', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '답이 틀렸다면 나눠 본다',
    from: [2, 3],
    rows: [
      {
        parts: [
          { title: '카드를 잘못 꺼냈나?', tag: '검색 문제', text: '자르는 법, 찾는 법' },
          { title: '카드는 맞는데 잘못 읽었나?', tag: '생성 문제', text: '설명서, 카드 수' },
        ],
      },
    ],
  },
  {
    title: '이 방법 전체',
    rows: [
      {
        parts: [
          {
            title: '오픈북 시험',
            tag: 'RAG',
            text: '회사 문서와 최신 정보로 답한다',
            tone: 'link',
          },
          { title: '외우게 하기', tag: '미세 조정', text: '말투와 형식에 어울린다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
