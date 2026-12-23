import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '되풀이되는 고민에 붙인 이름',
    rows: [
      {
        parts: [
          {
            title: '고민 → 답 → 이름',
            tag: '디자인 패턴',
            text: '바뀌는 부분을 떼어 낸다',
            tone: 'link',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '만드는 고민 (생성)',
    rows: [
      {
        parts: [
          { title: '제조 담당에게 맡긴다', tag: '팩토리', text: '고르는 코드를 한곳에' },
          { title: '하나만 만들어 함께', tag: '싱글톤', text: '숨은 의존. 테스트가 어렵다' },
        ],
      },
      {
        parts: [
          {
            title: '필요한 곳에 넣어 준다',
            tag: '의존성 주입',
            text: '싱글톤의 단점을 줄인다',
            tone: 'accent',
          },
          { title: '주문서 한 칸씩', tag: '빌더', text: '고를 것이 많을 때' },
        ],
      },
    ],
  },
  {
    title: '감싸는 고민 (구조)',
    rows: [
      {
        parts: [
          { title: '토핑 더하기', tag: '데코레이터', text: '기능을 더한다' },
          { title: '앞에서 대신', tag: '프록시', text: '접근을 조절한다' },
          { title: '변환 플러그', tag: '어댑터', text: '모양을 맞춘다', tone: 'accent' },
        ],
      },
      { parts: [{ title: '계산대 한 곳', tag: '퍼사드', text: '복잡한 것 앞의 쉬운 창구' }] },
    ],
  },
  {
    title: '움직이는 고민 (행동)',
    rows: [
      {
        parts: [
          { title: '방법 갈아 끼우기', tag: '전략', text: 'if가 자꾸 늘 때', tone: 'accent' },
          { title: '신청한 모두에게 알림', tag: '옵저버', text: '해제를 잊으면 메모리 누수' },
        ],
      },
      {
        parts: [
          { title: '본사의 조리 순서', tag: '템플릿 메서드', text: '빈칸만 지점이 채운다' },
          { title: '할 일을 쪽지로', tag: '커맨드', text: '쌓고, 미루고, 되돌린다' },
          { title: '못 풀면 다음 사람', tag: '책임 연쇄', text: '미들웨어, 필터' },
        ],
      },
    ],
  },
  {
    title: '쓰지 않을 때',
    rows: [
      {
        parts: [
          { title: '방법이 하나뿐이면', text: '파일만 늘어난다. 세 번쯤 되풀이될 때 떼어 낸다' },
        ],
      },
    ],
  },
  {
    title: '상황이 바뀌면 할 일도 바뀐다',
    rows: [
      {
        parts: [
          { title: '접수, 제조 중, 완료', tag: '상태 패턴', text: '적히지 않은 길은 못 간다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
