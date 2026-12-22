import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '일이 생겼다',
      rows: [
        [{ id: 'ev', title: '"주문됐다"만 말한다', tag: '이벤트', text: '아웃박스로 안 잃게' }],
        [{ id: 'who', title: '명단을 만든다', tag: '수신자', text: '조각으로 나눈다' }],
        [
          {
            id: 'q1',
            title: '받겠다고 했나?',
            tag: '수신 설정',
            text: '보내기 직전에 다시',
            ask: true,
          },
        ],
      ],
    },
    {
      title: '줄을 세운다',
      rows: [
        [
          { id: 'no', title: '보내지 않는다', tag: '제외', text: '끔, 한도, 밤 시간' },
          {
            id: 'q',
            title: '방법과 급함으로 나눈다',
            tag: '채널별 큐',
            text: '인증 번호는 따로',
            tone: 'link',
          },
        ],
        [
          {
            id: 'q2',
            title: '이미 적혀 있나?',
            tag: '유일 제약',
            text: '사건 + 사람 + 방법',
            ask: true,
          },
        ],
      ],
    },
    {
      title: '보낸다',
      rows: [
        [
          { id: 'sk', title: '넘어간다', tag: '중복', tone: 'accent' },
          {
            id: 'sd',
            title: '바깥 회사를 부른다',
            tag: '발송',
            text: '회사를 바꿔 낄 수 있게',
            tone: 'link',
          },
        ],
        [{ id: 'q3', title: '어떻게 됐나?', ask: true }],
        [
          { id: 'ok', title: '받아 줬다', tag: '성공', text: '읽음은 아니다' },
          { id: 'rt', title: '잠깐 아프다', tag: '재시도', text: '백오프' },
          {
            id: 'dl',
            title: '없는 주소다',
            tag: '토큰 삭제',
            text: '다시 안 한다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'ev', to: 'who' },
    { from: 'who', to: 'q1' },
    { from: 'q1', to: 'no', label: '아니다' },
    { from: 'q1', to: 'q', label: '그렇다' },
    { from: 'q', to: 'q2' },
    { from: 'q2', to: 'sk', label: '있다' },
    { from: 'q2', to: 'sd', label: '없다' },
    { from: 'sd', to: 'q3' },
    { from: 'q3', to: 'ok' },
    { from: 'q3', to: 'rt' },
    { from: 'q3', to: 'dl' },
    { from: 'rt', to: 'sd', label: '간격을 두고', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '덜 보내기',
    from: [2],
    rows: [
      {
        parts: [
          { title: '"수아님 외 29명"', tag: '묶기' },
          { title: '하루에 몇 개까지', tag: '한도', text: '가운데 한 곳에서 센다' },
        ],
      },
      {
        parts: [
          { title: '받는 사람의 시간대로', tag: '조용한 시간' },
          { title: '잘못 나갔을 때', tag: '멈춤 단추', text: '1%에게 먼저' },
        ],
      },
    ],
  },
  {
    title: '바깥 회사 다루기',
    from: [3],
    rows: [
      {
        parts: [
          { title: '계속 실패하면 다른 회사로', tag: '서킷 브레이커' },
          { title: '나중에 결과를 알려 준다', tag: '웹훅' },
        ],
      },
      {
        parts: [
          { title: '휴대폰마다 받는 주소', tag: '기기 토큰', text: '로그아웃하면 뗀다' },
          { title: '두 번 올 수도 있다', tag: '최소 한 번 전달' },
        ],
      },
    ],
  },
  {
    title: '끝내 안 되면',
    from: [3],
    rows: [
      {
        parts: [
          { title: '따로 모아 사람이 본다', tag: 'DLQ' },
          { title: '늦으면 버린다', tag: '유효 시간', text: '인증 번호' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
