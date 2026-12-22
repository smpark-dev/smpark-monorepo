import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '쪽지에 무엇이 적히나',
    next: '쪽지를 베끼면',
    rows: [
      {
        parts: [
          { title: '값 그대로', tag: '원시 타입', text: '숫자, 문자열, true/false, null…' },
          { title: '집 주소', tag: '참조 타입', text: '객체, 배열, 함수', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '베낀 뒤에 고치면',
    next: '따로 고치고 싶으면',
    rows: [
      {
        parts: [
          { title: '서로 상관없다', tag: '원시 타입' },
          { title: '같은 집이라 함께 바뀐다', tag: '참조 타입', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '집을 새로 짓기',
    rows: [
      {
        parts: [
          { title: '집만 새로', tag: '얕은 복사', text: '{ ...a }. 안쪽은 함께 쓴다' },
          { title: '안쪽까지 모두', tag: '깊은 복사', text: 'structuredClone', tone: 'accent' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '같은지 비교하기',
    from: [2],
    rows: [
      {
        parts: [
          { title: '그대로 비교', tag: '===', text: '객체는 주소를 비교', tone: 'accent' },
          { title: '바꿔서 비교', tag: '== (타입 변환)', text: '결과를 짐작하기 어렵다' },
        ],
      },
    ],
  },
  {
    title: 'React가 알아채려면',
    from: [3],
    rows: [
      {
        chain: true,
        parts: [
          { title: '고치지 말고 새로 만든다', tag: '불변성', tone: 'accent' },
          { title: '주소가 달라졌다', tag: 'Object.is' },
          { title: '다시 그린다', tag: '렌더링' },
        ],
      },
    ],
  },
  {
    title: '비어 있을 때 기본값',
    rows: [
      {
        parts: [
          { title: '0과 빈 글자도 “없음”', tag: '||', text: 'falsy면 기본값' },
          { title: '정말 없을 때만', tag: '??', text: 'null, undefined', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '집을 못 고치게',
    rows: [
      {
        parts: [
          { title: '쪽지를 못 바꾼다', tag: 'const', text: '집은 고칠 수 있다' },
          { title: '집의 바로 안쪽만 잠근다', tag: 'Object.freeze', text: '별장은 안 잠긴다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
