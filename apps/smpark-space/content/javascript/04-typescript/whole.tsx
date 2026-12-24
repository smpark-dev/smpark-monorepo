import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '라벨 붙이기',
    next: '검수원이 확인한다',
    rows: [
      {
        parts: [
          { title: '알아서 붙는 라벨', tag: '타입 추론', text: 'const age = 30' },
          { title: '직접 쓰는 라벨', tag: 'interface · type', text: '“또는”은 뒤쪽만 된다' },
        ],
      },
    ],
  },
  {
    title: '창고 안에서 검수',
    next: '출고할 때 라벨을 뗀다',
    rows: [
      {
        parts: [
          { title: '실행 전에 실수를 찾는다', tag: '타입 검사', tone: 'accent' },
          { title: '확인하면 정확해진다', tag: '타입 좁히기', text: 'if (typeof …)' },
        ],
      },
    ],
  },
  {
    title: '라벨 없이 실행',
    next: '밖에서 온 상자는',
    rows: [
      {
        parts: [
          {
            title: '자바스크립트만 남는다',
            tag: '컴파일',
            text: '타입은 실행 중에 없다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '열어서 확인하기',
    rows: [
      {
        parts: [
          {
            title: 'API 응답, 사용자 입력, 환경 변수',
            tag: '런타임 검증',
            text: 'zod 같은 스키마로. as는 확인이 아니다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '뭔지 모르는 상자',
    from: [4],
    rows: [
      {
        parts: [
          { title: '검사하지 마세요', tag: 'any', text: '뒤로 옮아 간다' },
          { title: '확인하기 전엔 못 써요', tag: 'unknown', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '내용물을 나중에 정하는 상자',
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '넣은 것과 꺼낸 것이 같은 종류',
            tag: '제네릭 <T>',
            text: 'any처럼 잊어버리지 않는다',
            tone: 'link',
          },
        ],
      },
    ],
  },
  {
    title: '말이 안 되는 상태 막기',
    from: [1],
    rows: [
      {
        parts: [
          {
            title: '경우마다 이름표를 단다',
            tag: '구분된 유니온',
            text: 'loading | error | success',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '검수원을 더 잘 쓰기',
    rows: [
      {
        parts: [
          { title: '올 상자가 없는 자리', tag: 'never', text: '빠뜨린 경우를 찾는다' },
          { title: '검수만 받고 라벨은 그대로', tag: 'satisfies', text: '이름을 정확히 기억' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
