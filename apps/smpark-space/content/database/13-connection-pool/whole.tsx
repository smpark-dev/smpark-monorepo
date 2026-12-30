import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '대여소',
      rows: [
        [
          {
            id: 'pool',
            title: '미리 맺어 둔 연결',
            tag: '커넥션 풀',
            text: '앱이 켜질 때 한 번 만든다',
            tone: 'link',
          },
        ],
        [{ id: 'q1', title: '남은 자전거가 있나?', ask: true }],
        [
          { id: 'take', title: '바로 타고 간다', text: '새로 조립하지 않는다' },
          {
            id: 'wait',
            title: '앞에서 줄을 선다',
            tag: '풀 고갈',
            text: '몇 초까지만 기다린다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '시장 가는 길',
      rows: [
        [
          {
            id: 'work',
            title: '볼일을 본다',
            tag: '트랜잭션',
            text: '세워 두고 딴 일을 하지 않는다',
          },
        ],
        [{ id: 'q2', title: '정한 시간 안에 끝났나?', ask: true }],
        [
          { id: 'done', title: '장부를 끝맺는다', tag: 'COMMIT' },
          {
            id: 'cut',
            title: 'DB가 끊는다',
            tag: 'statement_timeout',
            text: '되돌리고 끝낸다',
            tone: 'accent',
          },
        ],
      ],
    },
    {
      title: '제자리',
      rows: [
        [
          {
            id: 'back',
            title: '넘어져도 돌려놓는다',
            tag: 'finally',
            text: '빠뜨리면 하나씩 샌다(연결 누수)',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'pool', to: 'q1' },
    { from: 'q1', to: 'take', label: '있다' },
    { from: 'q1', to: 'wait', label: '없다' },
    { from: 'take', to: 'work' },
    { from: 'wait', to: 'work' },
    { from: 'work', to: 'q2' },
    { from: 'q2', to: 'done', label: '끝났다' },
    { from: 'q2', to: 'cut', label: '넘겼다' },
    { from: 'done', to: 'back' },
    { from: 'cut', to: 'back' },
    { from: 'back', to: 'pool', label: '다시 빌려준다', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '새로 조립하는 값',
    from: [1],
    rows: [
      {
        parts: [
          { title: '암호화를 약속한다', tag: 'TLS', text: '여러 번 오간다' },
          { title: '그 연결만 맡을 일꾼', tag: '프로세스', text: '놀아도 메모리를 쓴다' },
        ],
      },
    ],
  },
  {
    title: '몇 대를 둘까',
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '1초의 요청 × 쥐는 시간',
            tag: '리틀의 법칙',
            text: '여유를 조금 더한다',
            tone: 'link',
          },
          { title: 'DB가 받아 주는 한도', tag: '최대 연결 수', text: '서버 수 × 풀 크기보다 크게' },
        ],
      },
      {
        parts: [
          { title: '무거운 일은 따로', tag: '벌크헤드', text: '작은 풀을 하나 더' },
          { title: '풀 앞의 풀', tag: '커넥션 풀러', text: '서버리스처럼 앱이 많을 때' },
        ],
      },
    ],
  },
  {
    title: '왜 모자랄까',
    from: [2],
    rows: [
      {
        parts: [
          { title: '쥔 채 바깥에 전화한다', text: '빌리기 전이나 돌려준 뒤에' },
          { title: '쥔 채 하나를 더 빌린다', tag: '데드락', text: 'DB는 알아채지 못한다' },
        ],
      },
    ],
  },
  {
    title: '돌려쓰는 것이라 생기는 일',
    from: [3],
    rows: [
      {
        parts: [
          { title: '중간에서 말없이 버렸다', tag: '방화벽', text: '쉬는 시간을 더 짧게' },
          { title: '앞사람의 설정이 남았다', tag: 'SET LOCAL', text: '트랜잭션과 함께 사라진다' },
        ],
      },
      {
        parts: [
          { title: '잠근 사람과 푸는 사람이 다르다', tag: '권고 잠금', text: '풀러를 둘 때' },
          { title: '문 닫기 전에 다 돌려받는다', tag: '우아한 종료' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
