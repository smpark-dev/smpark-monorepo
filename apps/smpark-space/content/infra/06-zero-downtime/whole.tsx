import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '바탕 만들기',
    next: '바꾸는 방법을 고른다',
    rows: [
      {
        parts: [
          { title: '가게를 여러 칸으로', tag: '로드밸런서 + 여러 대' },
          {
            title: '손님을 기억하지 않는다',
            tag: '상태 없는 서버',
            text: '세션은 Redis에',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '바꾸는 방법',
    next: '어떤 방법이든 지킬 것',
    rows: [
      {
        parts: [
          { title: '테이블 하나씩', tag: '롤링', text: '자원이 적게 든다. 두 버전이 섞인다' },
          { title: '옆 가게를 열고 한 번에', tag: '블루-그린', text: '두 배 필요. 바로 되돌린다' },
        ],
      },
      {
        parts: [
          {
            title: '일부 손님에게 먼저',
            tag: '카나리',
            text: '피해가 작다. 모니터링이 필요하다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '잘 끄고 잘 켜기',
    rows: [
      {
        parts: [
          { title: '식사 중인 손님은 마치고', tag: '우아한 종료', text: 'SIGTERM' },
          { title: '준비가 끝나면 받는다', tag: '준비 상태 확인', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '문제가 생기면',
    from: [2],
    rows: [{ parts: [{ title: '이전 버전으로', tag: '롤백', text: '블루-그린은 스위치 하나' }] }],
  },
  {
    title: '창고(DB) 구조 바꾸기: 확장-축소',
    from: [2],
    rows: [
      {
        chain: true,
        parts: [
          { title: '새 칸을 더한다', tag: '늘리기' },
          { title: '양쪽에 쓴다', tag: '옮기기' },
          { title: '새 칸을 읽는다', tag: '읽기 전환' },
          { title: '옛 칸을 지운다', tag: '줄이기', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '올리는 때와 여는 때 나누기',
    from: [2],
    rows: [{ parts: [{ title: '미리 올려 두고 나중에 켠다', tag: '기능 플래그' }] }],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
