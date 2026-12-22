import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '출발 전: 장비 확인',
    next: '합치고 일을 이어 간다',
    rows: [
      {
        parts: [
          {
            title: '봐 주기 좋게',
            tag: '작은 PR',
            text: '왜 바꿨나, 어떻게 확인했나. 덜 된 기능은 기능 플래그로 끈다',
          },
          { title: '장비를 보고 말한다', tag: '코드 리뷰', text: '까닭 + 중요도', tone: 'accent' },
        ],
      },
      { parts: [{ title: '의견이 다르면', tag: '기준 맞추기', text: '걱정하는 상황부터 듣는다' }] },
    ],
  },
  {
    title: '오르는 중: 무전',
    next: '그래도 사고가 났다면',
    rows: [
      {
        parts: [
          { title: '범위와 조건으로', tag: '일정 산정', text: '이틀에서 나흘' },
          {
            title: '늦어질 것 같으면',
            tag: '바로 공유',
            text: '대안과 추천을 함께',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '사고: 장애 대응',
    next: '급한 불을 끈 뒤',
    rows: [
      {
        chain: true,
        parts: [
          { title: '알린다', text: '아는 만큼 바로' },
          { title: '먼저 구한다', tag: '롤백', text: '기능 끄기', tone: 'accent' },
          { title: '원인을 찾는다', text: '그다음에' },
        ],
      },
    ],
  },
  {
    title: '내려와서: 적기',
    rows: [
      {
        parts: [
          {
            title: '탓하지 않고 구조를 본다',
            tag: '포스트모템',
            text: '할 일 + 맡은 사람 + 날짜',
            tone: 'link',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '경험을 말하는 틀',
    rows: [
      {
        chain: true,
        parts: [
          { title: '상황', tag: 'S' },
          { title: '맡은 일', tag: 'T' },
          { title: '한 일', tag: 'A', text: '가장 길게', tone: 'accent' },
          { title: '결과', tag: 'R' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
