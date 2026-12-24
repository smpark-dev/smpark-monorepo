import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '적는다',
      rows: [
        [{ id: 'q', ask: true, title: '적는 동안 화면이 바뀌나?' }],
        [
          { id: 'c', title: 'React가 쥔다', tag: '제어', text: '그 칸만' },
          { id: 'u', title: '입력칸에 맡긴다', tag: '비제어', text: '대부분은 이쪽', tone: 'link' },
        ],
        [{ id: 'bl', title: '떠날 때 확인한다', tag: 'blur 검증', text: '틀린 뒤엔 즉시' }],
      ],
    },
    {
      title: '낸다',
      rows: [
        [{ id: 'lock', title: '버튼을 잠근다', tag: '보내는 중', text: '눌렸다고 알려 준다' }],
        [{ id: 'fd', title: '한 묶음으로 보낸다', tag: 'FormData', text: '멱등 키도 함께' }],
      ],
    },
    {
      title: '안쪽에서',
      rows: [
        [{ id: 'dup', ask: true, title: '본 적 있는 번호인가?', tag: '멱등 키' }],
        [
          { id: 'same', title: '처음 결과를 준다', tag: '다시 처리 안 함' },
          { id: 'v', ask: true, title: '값이 맞나?', tag: '서버 검증' },
        ],
        [
          {
            id: 'er',
            title: '칸을 짚어 돌려준다',
            tag: 'field 오류',
            text: '적은 값은 둔다',
            tone: 'accent',
          },
          { id: 'ok', title: '처리한다', tag: '성공', tone: 'link' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'q', to: 'c', label: '그렇다' },
    { from: 'q', to: 'u', label: '아니다' },
    { from: 'c', to: 'bl' },
    { from: 'u', to: 'bl' },
    { from: 'bl', to: 'lock' },
    { from: 'lock', to: 'fd' },
    { from: 'fd', to: 'dup' },
    { from: 'dup', to: 'same', label: '있다' },
    { from: 'dup', to: 'v', label: '없다' },
    { from: 'v', to: 'er', label: '틀렸다' },
    { from: 'v', to: 'ok', label: '맞다' },
    { from: 'er', to: 'bl', label: '고친다', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '서류 붙이기',
    rows: [
      {
        parts: [
          { title: '큰 것은 저장소로 바로', tag: '미리 서명한 URL' },
          {
            title: '직접 적지 않는다',
            tag: 'Content-Type',
            text: 'boundary가 빠진다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '쓰던 것 지키기',
    rows: [
      {
        parts: [
          { title: '손을 멈추면 저장', tag: '임시 저장', text: '디바운스', tone: 'link' },
          { title: '떠나기 전에 묻는다', tag: 'beforeunload', text: '휴대폰은 못 믿는다' },
        ],
      },
    ],
  },
  {
    title: 'React 19',
    rows: [
      {
        parts: [
          { title: '결과와 진행 중', tag: 'useActionState' },
          { title: '먼저 바꾼다', tag: 'useOptimistic', text: '낙관적 업데이트' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
