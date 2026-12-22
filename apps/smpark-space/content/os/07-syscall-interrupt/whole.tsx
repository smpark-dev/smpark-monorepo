import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '로비: 사용자 모드',
      rows: [
        [
          { id: 'app', title: '파일을 읽어 주세요', tag: 'read()', text: '직접 만질 수 없다' },
          { id: 'back', title: '하던 일을 잇는다', tag: '복귀', tone: 'link' },
        ],
      ],
    },
    {
      title: '창구 안쪽: 커널 모드',
      rows: [
        [{ id: 'sc', title: '신청서를 받는다', tag: '시스템 콜', text: '권한과 인자를 검사' }],
        [{ id: 'have', title: '이미 꺼내 둔 것이 있나?', tag: '페이지 캐시', ask: true }],
        [
          { id: 'copy', title: '로비로 건넨다', tag: '메모리 복사' },
          {
            id: 'ask',
            title: '금고에 부탁한다',
            tag: '디스크 요청',
            text: '기다리는 동안 다른 프로그램을 돌린다',
            tone: 'accent',
          },
        ],
      ],
    },
    { title: '금고: 하드웨어', rows: [[{ id: 'disk', title: '꺼내는 중', tag: '디스크' }]] },
    {
      title: '벨이 울리면',
      apart: true,
      rows: [
        [
          { id: 'i1', title: '하던 일을 적어 둔다', tag: '레지스터 저장' },
          {
            id: 'i2',
            title: '벨에 맞는 일을 한다',
            tag: '인터럽트 핸들러',
            text: '커널 모드',
            tone: 'accent',
          },
          { id: 'i3', title: '적어 둔 데서 잇는다', tag: '복원' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'app', to: 'sc' },
    { from: 'sc', to: 'have' },
    { from: 'have', to: 'copy', label: '있다' },
    { from: 'have', to: 'ask', label: '없다' },
    { from: 'ask', to: 'disk' },
    { from: 'disk', to: 'copy', label: '다 됐다는 벨(인터럽트)', back: true },
    { from: 'copy', to: 'back', label: '데이터를 들고', back: true, side: 'left' },
    { from: 'i1', to: 'i2' },
    { from: 'i2', to: 'i3' },
  ],
};

const APART: IStage[] = [
  {
    title: '누가 벨을 울리나',
    rows: [
      {
        parts: [
          { title: '바깥 장치', tag: '하드웨어', text: '키보드, 패킷' },
          { title: '시계', tag: '타이머', text: '프로그램 교체' },
          { title: '명령 자신', tag: '예외, 트랩', text: '0으로 나누기' },
        ],
      },
    ],
  },
  {
    title: '드나드는 횟수 줄이기',
    rows: [
      {
        parts: [
          { title: '모아서 한 번에', tag: '버퍼링' },
          { title: '안에서 바로 넘긴다', tag: '제로 카피', text: 'sendfile', tone: 'link' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
