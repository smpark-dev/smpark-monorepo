import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '보낸다',
      rows: [
        [{ id: 'ch', title: '글자 "가"' }],
        [
          {
            id: 'cp',
            title: '번호 책에서 찾는다',
            tag: '유니코드',
            text: '코드 포인트 U+AC00',
            tone: 'link',
          },
        ],
        [
          {
            id: 'en',
            title: '테이프에 찍는다',
            tag: 'UTF-8',
            text: '1~4바이트. 가 = ea b0 80',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '받는다',
      rows: [
        [
          {
            id: 'q1',
            title: '같은 방법으로 읽나?',
            tag: '디코딩',
            text: 'charset으로 알려 준다',
            ask: true,
          },
        ],
        [
          { id: 'ok', title: '글자가 나온다', tag: '정상' },
          { id: 'q2', title: '바이트가 남아 있나?', ask: true },
        ],
      ],
    },
    {
      title: '깨졌을 때',
      rows: [
        [
          {
            id: 'rv',
            title: '바른 방법으로 다시 읽는다',
            tag: '복구 가능',
            text: 'ê°€ 처럼 보인다',
          },
          {
            id: 'ls',
            title: '되돌릴 수 없다',
            tag: '손실',
            text: '� 나 ? 로 저장됐다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'ch', to: 'cp' },
    { from: 'cp', to: 'en' },
    { from: 'en', to: 'q1' },
    { from: 'q1', to: 'ok', label: '그렇다' },
    { from: 'q1', to: 'q2', label: '다르다' },
    { from: 'q2', to: 'rv', label: '있다' },
    { from: 'q2', to: 'ls', label: '없다' },
  ],
};

const APART: IStage[] = [
  {
    title: '몇 글자인가',
    rows: [
      {
        parts: [
          { title: '👍는 2', tag: 'length', text: 'UTF-16의 칸 수' },
          { title: '눈에 보이는 대로', tag: 'Intl.Segmenter', text: '잘라도 안 깨진다' },
        ],
      },
    ],
  },
  {
    title: '같아 보이는데 다르다',
    rows: [
      {
        parts: [
          { title: '한 덩어리로 맞춘다', tag: 'NFC', text: '정규화. 유일해야 하면 꼭' },
          { title: 'ㄱ, ㅏ, ㄱ 으로 푼다', tag: 'NFD', text: '파일 이름에서 만난다' },
        ],
      },
    ],
  },
  {
    title: '자주 만나는 자리',
    from: [2],
    rows: [
      {
        parts: [
          { title: '이모지만 오류', tag: 'utf8mb4', text: '옛 설정은 3바이트까지', tone: 'accent' },
          { title: '엑셀에서 깨진 CSV', tag: 'BOM', text: '앞에 붙는 세 바이트' },
        ],
      },
      {
        parts: [
          { title: '조각이 글자를 끊는다', tag: 'TextDecoder', text: '남은 바이트를 잇는다' },
          { title: '영어 128자는 그대로', tag: 'ASCII', text: '한 바이트' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
