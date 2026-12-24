import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '만든다',
      rows: [
        [
          {
            id: 'jar',
            title: '주방째 싣는다',
            tag: '실행 가능한 jar',
            text: '모든 환경에 같은 것',
          },
        ],
      ],
    },
    {
      title: '켠다: 누가 이기나',
      rows: [
        [{ id: 'c1', ask: true, title: '명령줄에 있나?', tag: '--shop.name' }],
        [{ id: 'c2', ask: true, title: '환경 변수에 있나?', tag: 'SHOP_NAME' }],
        [{ id: 'c3', ask: true, title: 'jar 밖에 있나?', tag: '바깥 application.yml' }],
        [
          { id: 'c4', title: 'jar 안의 것', tag: '프로필 → 공통' },
          { id: 'use', title: '이 값으로 켠다', tag: '설정 완료', tone: 'link' },
        ],
      ],
    },
    {
      title: '돈다',
      rows: [
        [
          { id: 'live', title: '살아 있나', tag: '생존 확인', text: '아니면 다시 띄운다' },
          {
            id: 'ready',
            title: '받을 수 있나',
            tag: '준비 확인',
            text: '아니면 손님을 안 보낸다',
            tone: 'link',
          },
        ],
        [
          {
            id: 'end',
            title: '마지막 손님까지',
            tag: '우아한 종료',
            text: 'SIGTERM을 받으면',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'jar', to: 'c1' },
    { from: 'c1', to: 'c2', label: '없다' },
    { from: 'c2', to: 'c3', label: '없다' },
    { from: 'c3', to: 'c4', label: '없다' },
    { from: 'c4', to: 'use' },
    { from: 'c1', to: 'use', label: '있다', side: 'right' },
    { from: 'c2', to: 'use', side: 'right' },
    { from: 'c3', to: 'use', side: 'right' },
    { from: 'use', to: 'live' },
    { from: 'use', to: 'ready' },
    { from: 'live', to: 'end' },
    { from: 'ready', to: 'end' },
  ],
};

const APART: IStage[] = [
  {
    title: '비밀값',
    rows: [
      {
        parts: [
          { title: '켤 때 건넨다', tag: '시크릿 매니저' },
          { title: '없으면 켜지지 않는다', tag: 'placeholder 오류', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '설정을 받는 법',
    rows: [
      {
        parts: [{ title: '하나씩 받는다', tag: '@Value' }],
      },
      {
        parts: [{ title: '묶어서 받고 검사까지', tag: '@ConfigurationProperties', tone: 'link' }],
      },
    ],
  },
  {
    title: '조심할 것',
    rows: [
      {
        parts: [
          {
            title: '생존 확인에 넣지 않는다',
            tag: 'DB 확인',
            text: '모두 함께 다시 켜진다',
            tone: 'accent',
          },
          { title: '다 열지 않는다', tag: '/actuator/*', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
