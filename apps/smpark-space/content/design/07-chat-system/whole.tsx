import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '보내는 방',
      rows: [
        [
          {
            id: 'c',
            title: '이름표를 붙여 보낸다',
            tag: '기기가 만든 번호',
            text: '멱등성 키처럼 한 번만',
          },
        ],
        [{ id: 'w', title: '선이 꽂힌 교환대', tag: '웹소켓', text: '연결 서버', tone: 'link' }],
      ],
    },
    {
      title: '메모부터 적는다',
      rows: [
        [{ id: 's', title: '방마다 번호를 매긴다', tag: '순번', text: '시계를 믿지 않는다' }],
        [
          {
            id: 'd',
            title: '적어 둔다',
            tag: '저장',
            text: '방 번호로 나눈다: 샤딩',
            tone: 'link',
          },
        ],
        [{ id: 'a', title: '"받았습니다, 128"', tag: '응답', text: '체크 표시로 바뀐다' }],
      ],
    },
    {
      title: '받는 방을 찾는다',
      rows: [
        [
          {
            id: 'q1',
            title: '지금 꽂혀 있나?',
            tag: '접속 목록',
            text: '시간 제한을 둔다',
            ask: true,
          },
        ],
        [
          { id: 'p', title: '그 교환대로 넘긴다', tag: 'Pub/Sub', text: '놓쳐도 괜찮다' },
          { id: 'n', title: '벨을 울려 둔다', tag: '푸시 알림', text: '내용은 다 안 담는다' },
        ],
      ],
    },
    {
      title: '빠진 것을 채운다',
      rows: [
        [
          {
            id: 'y',
            title: '"128까지 받았어요"',
            tag: '동기화',
            text: '그 뒤를 모두 받는다',
            tone: 'link',
          },
        ],
        [{ id: 'r', title: '어디까지 읽었나', tag: '읽은 위치', text: '사람마다 숫자 하나' }],
      ],
    },
  ],
  edges: [
    { from: 'c', to: 'w' },
    { from: 'w', to: 's' },
    { from: 's', to: 'd' },
    { from: 'd', to: 'a' },
    { from: 'a', to: 'q1' },
    { from: 'q1', to: 'p', label: '있다' },
    { from: 'q1', to: 'n', label: '없다' },
    { from: 'p', to: 'y', label: '놓쳤다면' },
    { from: 'n', to: 'y', label: '돌아오면' },
    { from: 'y', to: 'r' },
  ],
};

const APART: IStage[] = [
  {
    title: '어디에 적나',
    from: [2],
    rows: [
      {
        parts: [
          { title: '쏟아지는 말', tag: 'NoSQL', text: '읽는 모양이 하나다' },
          { title: '회원과 방', tag: '관계형 DB' },
        ],
      },
    ],
  },
  {
    title: '퍼뜨리는 법',
    from: [3],
    rows: [
      {
        parts: [
          { title: '작은 방', tag: '쓸 때 퍼뜨리기', text: '받는 쪽이 빠르다' },
          { title: '아주 큰 방', tag: '읽을 때 모으기', text: '보는 사람에게만' },
        ],
      },
      { parts: [{ title: '하나를 여럿에게', tag: '팬아웃' }] },
    ],
  },
  {
    title: '교환대가 꺼지면',
    from: [1],
    rows: [
      {
        parts: [
          { title: '한꺼번에 돌아온다', tag: '재접속 폭주', text: '연쇄로 번진다', tone: 'accent' },
          { title: '제각각 기다린다', tag: '지수 백오프', text: '무작위를 섞는다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
