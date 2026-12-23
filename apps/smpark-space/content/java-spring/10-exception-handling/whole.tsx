import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '사고를 알린다',
      rows: [
        [{ id: 'th', title: '보고서를 쓴다', tag: 'throw', text: '스택 트레이스를 적는다' }],
        [{ id: 'k', title: '손쓸 수 있는 일인가?', ask: true }],
        [
          { id: 'er', title: '잡지 않는다', tag: 'Error', text: '메모리 부족' },
          { id: 'k2', title: '컴파일러가 강제하나?', ask: true },
        ],
        [
          { id: 'un', title: '적지 않아도 된다', tag: '언체크 예외', text: 'RuntimeException' },
          { id: 'ch', title: '잡거나 throws', tag: '체크 예외', text: 'IOException' },
        ],
      ],
    },
    {
      title: '올라간다',
      rows: [
        [{ id: 'can', title: '여기서 할 일이 있나?', tag: '호출 스택', ask: true }],
        [
          { id: 'up', title: '그대로 올린다', text: '삼키지 않는다', tone: 'accent' },
          { id: 'act', title: '다시, 대신, 알림', tag: 'catch', tone: 'link' },
        ],
        [{ id: 'wr', title: '말을 바꿔 던진다면', tag: '예외 연쇄', text: '원래 예외를 붙인다' }],
      ],
    },
    {
      title: '마지막 한 곳에서',
      rows: [
        [
          {
            id: 'last',
            title: '기록하고 응답한다',
            tag: '@ControllerAdvice',
            text: '로그는 한 번만',
            tone: 'link',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'th', to: 'k' },
    { from: 'k', to: 'er', label: '아니다' },
    { from: 'k', to: 'k2', label: '그렇다' },
    { from: 'k2', to: 'un', label: '아니다' },
    { from: 'k2', to: 'ch', label: '그렇다' },
    { from: 'un', to: 'can' },
    { from: 'ch', to: 'can' },
    { from: 'can', to: 'up', label: '없다' },
    { from: 'can', to: 'act', label: '있다' },
    { from: 'act', to: 'wr' },
    { from: 'wr', to: 'last' },
    { from: 'up', to: 'can', label: '윗층에서 다시', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '밸브 잠그기',
    rows: [
      {
        parts: [
          {
            title: '저절로 닫힌다',
            tag: 'try-with-resources',
            text: '거꾸로 닫는다',
            tone: 'link',
          },
          { title: '닫다가 난 것은', tag: 'Suppressed', text: '첫 예외를 지킨다' },
        ],
      },
    ],
  },
  {
    title: '하지 않을 것',
    rows: [
      {
        parts: [
          { title: '빈 catch', tag: '삼키기', tone: 'accent' },
          { title: 'finally에서 return', tag: '예외가 사라진다', tone: 'accent' },
          { title: '흐름 제어', tag: '스택 기록이 비싸다' },
        ],
      },
    ],
  },
  {
    title: '업무 예외',
    rows: [
      {
        parts: [
          { title: '부모 하나와 오류 코드', tag: 'BusinessException', text: '화면은 코드로 구분' },
          { title: '흔한 결과는', tag: 'Optional', text: '예외로 만들지 않는다' },
        ],
      },
    ],
  },
  {
    title: '트랜잭션과 만나면',
    rows: [
      {
        parts: [
          { title: '되돌린다', tag: '언체크 예외' },
          { title: '그대로 커밋된다', tag: '체크 예외', text: 'rollbackFor', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
