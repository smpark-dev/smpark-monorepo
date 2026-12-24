import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '시험 전에 미리',
      rows: [
        [
          { id: 'ch', title: '카드로 자르기', tag: '청크' },
          { id: 'em', title: '뜻을 숫자로', tag: '임베딩' },
          { id: 'db', title: '모아 둔다', tag: '벡터 DB', tone: 'accent' },
        ],
      ],
    },
    {
      title: '질문이 오면: 검색',
      rows: [
        [
          { id: 'vs', title: '뜻이 가까운 것', tag: '벡터 검색' },
          { id: 'ks', title: '같은 단어가 있는 것', tag: '키워드 검색' },
        ],
        [
          {
            id: 'au',
            title: '볼 권한이 있는 것만',
            tag: '권한 확인',
            text: '꺼낼 때부터',
            tone: 'accent',
          },
        ],
        [{ id: 'rr', title: '다시 줄 세운다', tag: '재정렬', text: '더 맞는 것을 앞으로' }],
        [{ id: 'q', title: '답이 카드에 있나?', tag: '프롬프트', text: '카드 + 질문', ask: true }],
      ],
    },
    {
      title: '보고 답 쓰기: 생성',
      rows: [
        [
          { id: 'an', title: '카드 안에서만 답한다', tag: 'LLM', tone: 'link' },
          { id: 'no', title: '모른다고 답한다', text: '지어내지 않는다' },
        ],
        [{ id: 'src', title: '어느 카드인지 밝힌다', tag: '출처' }],
      ],
    },
    {
      title: '답이 틀렸다면',
      apart: true,
      rows: [
        [{ id: 'w', title: '맞는 카드를 꺼냈나?', text: '나눠 본다', ask: true }],
        [
          { id: 'w1', title: '자르는 법, 찾는 법', tag: '검색 문제' },
          { id: 'w2', title: '설명서, 카드 수', tag: '생성 문제' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'ch', to: 'em' },
    { from: 'em', to: 'db' },
    { from: 'db', to: 'vs' },
    { from: 'db', to: 'ks' },
    { from: 'vs', to: 'au' },
    { from: 'ks', to: 'au' },
    { from: 'au', to: 'rr' },
    { from: 'rr', to: 'q' },
    { from: 'q', to: 'an', label: '있다' },
    { from: 'q', to: 'no', label: '없다' },
    { from: 'an', to: 'src' },
    { from: 'w', to: 'w1', label: '아니다' },
    { from: 'w', to: 'w2', label: '그렇다' },
  ],
};

const APART: IStage[] = [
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
  {
    title: '찾기를 숫자로 재기',
    rows: [
      {
        parts: [
          { title: '정답 카드가 들어왔나', tag: '재현율', text: '먼저 본다' },
          { title: '쓸모 있는 카드의 비율', tag: '정밀도', text: '낮으면 답이 흐려진다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
