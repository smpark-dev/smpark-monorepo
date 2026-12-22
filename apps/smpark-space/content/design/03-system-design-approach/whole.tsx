import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '묻기',
    next: '크기를 알아야 고른다',
    rows: [
      {
        parts: [
          { title: '무엇을 할 수 있나', tag: '기능 요구사항', text: '뺄 것도 정한다' },
          {
            title: '얼마나 잘해야 하나',
            tag: '비기능 요구사항',
            text: '설계를 가르는 것',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '셈하기',
    next: '숫자에 맞게 그린다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '하루 요청', tag: '어림 계산', text: '사람 × 횟수' },
          { title: '÷ 10만 초', tag: '평균 QPS' },
          { title: '× 2~3', tag: '최대 QPS', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '큰 방 배치',
    next: '가장 어려운 곳을 고른다',
    rows: [
      {
        parts: [
          { title: '주고받을 것', tag: 'API' },
          { title: '저장할 것', tag: '데이터 모델', text: '어떻게 찾을지' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '손님' },
          { title: '나눠 준다', tag: '로드 밸런서' },
          { title: '서버', tag: '무상태', text: '몇 대든 된다', tone: 'accent' },
          { title: '창고', tag: 'DB' },
        ],
      },
    ],
  },
  {
    title: '깊이 들어가기',
    next: '완벽한 설계는 없다',
    rows: [
      {
        parts: [
          {
            title: '한두 곳만',
            tag: '핵심 부분',
            text: '방법을 두 가지 이상 비교한다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '약한 곳 찾기',
    rows: [
      {
        parts: [
          {
            title: '하나가 꺼지면 모두 멈춤',
            tag: '단일 장애점',
            text: '복제와 넘겨받기',
            tone: 'accent',
          },
          { title: '열 배가 되면', tag: '병목', text: '대개 DB. 캐시, 읽기 복제본, 샤딩으로 푼다' },
        ],
      },
      { parts: [{ title: '고른 이유 + 잃는 것 + 바꿀 조건', tag: '트레이드오프' }] },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} />;
