import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '갈래를 살핀다',
      rows: [
        [
          {
            id: 'q',
            title: '양쪽이 모두 앞서 있나?',
            tag: '공통 조상',
            text: '갈라지기 직전과 비교한다',
            ask: true,
          },
        ],
        [
          { id: 'ff', title: '이름표만 옮긴다', tag: 'fast-forward', text: '빨리 감기' },
          { id: 'how', title: '어떻게 남길까?', ask: true },
        ],
      ],
    },
    {
      title: '합치는 방법',
      rows: [
        [
          {
            id: 'm',
            title: '만난 자리를 남긴다',
            tag: '머지 커밋',
            text: '부모가 둘',
            tone: 'accent',
          },
          { id: 's', title: '한 장으로 줄인다', tag: '스쿼시', text: 'PR 하나가 커밋 하나' },
          { id: 'r', title: '뒤에 다시 찍는다', tag: '리베이스', text: '번호가 바뀐다' },
        ],
        [
          {
            id: 'cf',
            title: '같은 곳을 다르게 고쳤나?',
            tag: '충돌',
            text: 'Git의 질문이다',
            ask: true,
          },
        ],
        [
          {
            id: 'fix',
            title: '맞게 고치고 마친다',
            tag: 'add → commit',
            text: '리베이스는 --continue. 모르면 물어본다',
          },
        ],
        [
          {
            id: 'ci',
            title: '합친 코드로 다시 확인',
            tag: '테스트(CI)',
            text: '글자는 안 부딪혀도 뜻이 어긋날 수 있다',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q', to: 'ff', label: '한쪽만' },
    { from: 'q', to: 'how', label: '양쪽 다' },
    { from: 'how', to: 'm' },
    { from: 'how', to: 's' },
    { from: 'how', to: 'r' },
    { from: 'm', to: 'cf' },
    { from: 's', to: 'cf' },
    { from: 'r', to: 'cf' },
    { from: 'cf', to: 'fix', label: '그렇다' },
    { from: 'cf', to: 'ci', label: '아니다' },
    { from: 'fix', to: 'ci' },
    { from: 'ff', to: 'ci', side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '꼭 지킬 것',
    rows: [
      {
        parts: [
          { title: '남이 받아 간 커밋은', tag: '리베이스 금지', text: '기록이 어긋난다' },
          {
            title: '내 브랜치를 덮어쓸 때',
            tag: '강제 푸시',
            text: '--force-with-lease로. 모르는 커밋이 있으면 멈춘다',
          },
        ],
      },
    ],
  },
  {
    title: '앨범을 몇 권 둘까',
    rows: [
      {
        parts: [
          { title: '두 권: 운영과 개발', tag: 'Git Flow', text: '여러 버전을 돌볼 때' },
          { title: '한 권과 짧은 갈래', tag: 'GitHub Flow', text: '웹 서비스' },
        ],
      },
      {
        parts: [
          { title: '하루 한 번은 합친다', tag: '트렁크 기반', text: '덜 된 것은 플래그로 끈다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
