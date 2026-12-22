import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '복사해 둘 것 고르기',
    next: '손님이 책을 찾는다',
    rows: [
      {
        parts: [
          {
            title: '자주 읽고, 잘 안 바뀌고, 가져오기 비싼 것',
            tag: '캐시',
            text: '느리면 먼저 인덱스부터 본다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '찾고, 없으면 만들어 둔다',
    next: '원본이 바뀌면',
    rows: [
      {
        chain: true,
        parts: [
          { title: '안내대를 본다', tag: 'Redis', text: '메모리라 빠르다' },
          { title: '있다', tag: '캐시 적중', text: '바로 준다', tone: 'accent' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '없다', tag: '캐시 미스' },
          { title: '서고에서 찾는다', tag: 'DB' },
          {
            title: '복사본을 둔다',
            tag: 'Cache-Aside',
            text: '다음 손님은 빠르다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '옛 복사본 치우기',
    rows: [
      {
        chain: true,
        parts: [
          { title: '원본을 먼저 고친다', tag: 'DB' },
          {
            title: '복사본을 버린다',
            tag: '캐시 무효화',
            text: '고치지 말고 지운다',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '놓쳐도 언젠가 버려지게', tag: 'TTL', text: '모든 복사본에 유통기한을 적는다' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '안내대가 꽉 차면',
    from: [1],
    rows: [{ parts: [{ title: '오래 안 본 것부터 치운다', tag: '축출 (LRU)' }] }],
  },
  {
    title: '인기 책의 복사본이 사라진 순간',
    from: [3],
    rows: [
      {
        chain: true,
        parts: [
          { title: '모두 서고로 몰린다', tag: '캐시 스탬피드' },
          {
            title: '막는 법',
            text: '한 명만 다녀오기, 유통기한 흩어 놓기, 미리 갱신',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
