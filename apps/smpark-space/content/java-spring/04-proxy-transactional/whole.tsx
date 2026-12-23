import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '부름이 들어온다',
      rows: [
        [{ id: 'call', title: '어디서 불렀나?', ask: true }],
        [
          {
            id: 'self',
            title: '방 안에서 스스로',
            tag: '내부 호출',
            text: '적용되지 않는다',
            tone: 'accent',
          },
          { id: 'px', title: '비서가 받는다', tag: '프록시', text: 'AOP', tone: 'link' },
        ],
      ],
    },
    {
      title: '장부를 편다',
      rows: [
        [{ id: 'has', title: '이미 장부가 있나?', tag: '전파', ask: true }],
        [
          { id: 'new', title: '새로 편다', tag: '트랜잭션 시작', text: '커넥션을 빌린다' },
          { id: 'join', title: '함께 쓴다', tag: 'REQUIRED', text: '실패도 함께' },
        ],
      ],
    },
    {
      title: '이사님이 처리한다',
      rows: [
        [{ id: 'run', title: '내 메서드를 실행한다', tag: '@Transactional' }],
        [{ id: 'ex', title: '예외가 나왔나?', ask: true }],
      ],
    },
    {
      title: '확정하거나 지운다',
      rows: [
        [
          { id: 'cm', title: '도장을 찍는다', tag: '커밋', tone: 'link' },
          { id: 'kind', title: '어떤 예외인가?', ask: true },
        ],
        [
          {
            id: 'chk',
            title: '그대로 확정한다',
            tag: '체크 예외',
            text: 'rollbackFor로 바꾼다',
            tone: 'accent',
          },
          { id: 'rb', title: '모두 지운다', tag: '롤백', text: '언체크 예외, Error' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'call', to: 'self', label: '같은 클래스' },
    { from: 'call', to: 'px', label: '밖에서' },
    { from: 'px', to: 'has' },
    { from: 'has', to: 'new', label: '없다' },
    { from: 'has', to: 'join', label: '있다' },
    { from: 'new', to: 'run' },
    { from: 'join', to: 'run' },
    { from: 'run', to: 'ex' },
    { from: 'ex', to: 'cm', label: '아니다' },
    { from: 'ex', to: 'kind', label: '그렇다' },
    { from: 'kind', to: 'chk', label: '체크' },
    { from: 'kind', to: 'rb', label: '언체크' },
  ],
};

const APART: IStage[] = [
  {
    title: '비서를 만드는 방법',
    rows: [
      {
        parts: [
          { title: '인터페이스를 구현', tag: 'JDK 동적 프록시' },
          { title: '클래스를 상속', tag: 'CGLIB', text: '부트의 기본', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '아무 말 없이 안 걸리는 곳',
    rows: [
      {
        parts: [
          { title: '내부 호출', tag: '클래스를 나눈다', tone: 'accent' },
          { title: 'private, final 메서드', tag: '상속으로 못 바꾼다' },
          { title: '다른 스레드', tag: '@Async' },
        ],
      },
    ],
  },
  {
    title: 'AOP의 말',
    rows: [
      {
        parts: [
          { title: '떼어 낸 일', tag: '애스펙트' },
          { title: '언제 무엇을', tag: '어드바이스' },
          { title: '어디에', tag: '포인트컷' },
        ],
      },
    ],
  },
  {
    title: '따로 하고 싶을 때',
    rows: [
      {
        parts: [
          { title: '새로 연다', tag: 'REQUIRES_NEW', text: '커넥션 두 개', tone: 'accent' },
          { title: '확정된 뒤에', tag: 'AFTER_COMMIT', text: '메일 보내기' },
        ],
      },
      {
        parts: [
          { title: '일부만 되돌린다', tag: 'NESTED', text: '저장점' },
          { title: '읽기만 한다', tag: 'readOnly' },
        ],
      },
    ],
  },
  {
    title: '확정된 뒤의 함정',
    rows: [
      {
        parts: [
          { title: '응답까지 붙잡는다', tag: '@Async', text: '다른 스레드로 넘긴다' },
          {
            title: '저장해도 사라진다',
            tag: 'REQUIRES_NEW',
            text: '새 장부를 연다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
