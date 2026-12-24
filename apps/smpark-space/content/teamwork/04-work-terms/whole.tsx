import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '일이 들어온다',
    next: '이번에 할 것을 고른다',
    rows: [
      {
        parts: [
          { title: '할 일 카드 한 장', tag: '이슈', text: '왜, 무엇이 되면 끝인지' },
          { title: '순서대로 쌓은 상자', tag: '백로그', text: '모두 하기로 한 것은 아니다' },
        ],
      },
    ],
  },
  {
    title: '기간을 정해 일한다',
    next: '만든 것을 확인한다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '이번 기간', tag: '스프린트', text: '보통 2주' },
          { title: '할 것', tag: '투두' },
          { title: '하는 중', tag: 'WIP', tone: 'accent' },
        ],
      },
      {
        parts: [
          {
            title: '매일 짧게 맞춘다',
            tag: '데일리 스크럼',
            text: '막힌 것을 드러낸다',
            tone: 'link',
          },
          { title: '끝나면 돌아본다', tag: '회고', text: '일하는 방법을 고친다' },
        ],
      },
    ],
  },
  {
    title: '끝났는지 확인한다',
    next: '기준을 모두 채우면',
    rows: [
      {
        chain: true,
        parts: [
          { title: '동료가 본다', tag: '코드 리뷰', text: 'LGTM' },
          { title: '품질을 본다', tag: 'QA', text: '회귀 확인' },
          { title: '다 됐다', tag: '완료의 정의', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '내보낸다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '서버에 올린다', tag: '배포' },
          {
            title: '손님에게 연다',
            tag: '릴리스',
            text: '기능 플래그로 나눌 수 있다',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '문제가 생기면 먼저', tag: '롤백' },
          { title: '바로 고쳐 낸다', tag: '핫픽스', text: '개발 브랜치에도 넣는다' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '일하는 방법',
    from: [2],
    rows: [
      {
        parts: [
          { title: '기간을 끊는다', tag: '스크럼', text: '목표와 스프린트' },
          { title: '흐르게 한다', tag: '칸반', text: '하는 중 카드 수를 제한' },
        ],
      },
    ],
  },
  {
    title: '빌려 쓴 시간',
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '급해서 미룬 정리',
            tag: '기술 부채',
            text: '이슈로 적어 두고 자주 고치는 곳부터 갚는다',
          },
        ],
      },
    ],
  },
  {
    title: '메신저의 줄임말',
    rows: [
      {
        parts: [
          { title: '되도록 빨리', tag: 'ASAP', text: '시각을 함께 적는다' },
          { title: '끝날 시각', tag: 'ETA' },
          { title: '참고로', tag: 'FYI' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
