import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '초소 앞',
      rows: [
        [
          {
            id: 'pw',
            title: '출입증을 본다',
            tag: '비밀번호',
            text: '맞아도 아직 밖이다. 번호 확인에만 쓰는 짧은 표를 준다',
          },
        ],
        [{ id: 'which', ask: true, title: '두 번째로 무엇을 낼까?', tag: '다중 인증' }],
        [
          {
            id: 'otp',
            title: '여섯 자리를 계산한다',
            tag: 'TOTP',
            text: '비밀키와 시각',
            tone: 'link',
          },
          {
            id: 'pk',
            title: '문제에 도장을 찍는다',
            tag: '패스키',
            text: '지금 주소도 함께',
            tone: 'link',
          },
          { id: 'rc', title: '비상용 통행증', tag: '복구 코드', text: '휴대폰을 잃었을 때' },
        ],
      ],
    },
    {
      title: '서버가 본다',
      rows: [
        [
          { id: 'otp2', title: '한 번 쓴 칸은 버린다', tag: '재사용 막기', text: '앞뒤 칸까지만' },
          {
            id: 'pk2',
            title: '도장 자국과 맞춘다',
            tag: '공개키',
            text: '서명, 문제, 주소를 본다',
          },
          { id: 'rc2', title: '갈아서 견준다', tag: '해시', text: '쓰면 지운다' },
        ],
        [{ id: 'ok', ask: true, title: '맞나?' }],
        [
          { id: 'in', title: '이제 들어온다', tag: '세션', text: '이때 새로 만든다' },
          {
            id: 'no',
            title: '틀린 횟수를 센다',
            tag: '시도 제한',
            text: '많아지면 잠그고 알린다',
            tone: 'accent',
          },
        ],
      ],
    },
  ],
  edges: [
    { from: 'pw', to: 'which' },
    { from: 'which', to: 'otp' },
    { from: 'which', to: 'pk' },
    { from: 'which', to: 'rc' },
    { from: 'otp', to: 'otp2' },
    { from: 'pk', to: 'pk2' },
    { from: 'rc', to: 'rc2' },
    { from: 'otp2', to: 'ok' },
    { from: 'pk2', to: 'ok' },
    { from: 'rc2', to: 'ok' },
    { from: 'ok', to: 'in', label: '맞다' },
    { from: 'ok', to: 'no', label: '틀리다' },
    { from: 'no', to: 'which', label: '다시', back: true, side: 'right' },
  ],
};

const APART: IStage[] = [
  {
    title: '왜 하나로는 모자랄까',
    from: [1],
    rows: [
      {
        parts: [
          { title: '다른 곳에서 샌 비밀번호', tag: '크리덴셜 스터핑', text: '맞는 값이 온다' },
          { title: '전화번호를 옮겨 간다', tag: '심 스와핑', text: '문자가 약한 까닭' },
        ],
      },
    ],
  },
  {
    title: '같은 번호가 나오는 까닭',
    from: [2],
    rows: [
      {
        parts: [
          { title: '비밀키에 칸 번호를 섞는다', tag: 'HMAC', text: '30초마다 다음 칸' },
          { title: '시계가 조금 달라도', text: '앞뒤 한 칸, 모두 90초' },
        ],
      },
    ],
  },
  {
    title: '맞는 번호인데도 막아야 할 때',
    from: [3],
    rows: [
      {
        parts: [
          {
            title: '엿본 번호를 다시 낸다',
            tag: '재사용 공격',
            text: '90초 안이면 계산은 맞다',
          },
          {
            title: '한꺼번에 스무 번 보낸다',
            tag: '경쟁 상태',
            text: '확인과 기록을 한 문장으로',
          },
        ],
      },
    ],
  },
  {
    title: '책을 어디에 둘까',
    from: [4],
    rows: [
      {
        parts: [
          {
            title: '펴 봐야 하니 잠가 둔다',
            tag: '암호화',
            text: 'TOTP의 비밀키. 열쇠는 DB 밖에',
            tone: 'link',
          },
          { title: '되찾는 길도 튼튼하게', text: '고객센터가 가장 약한 문이 된다' },
        ],
      },
    ],
  },
  {
    title: '"이제 묻지 마세요"',
    from: [5],
    rows: [
      {
        parts: [
          { title: '그 자리에서 한 번 더', tag: '재인증', text: '화면이 아니라 서버가 본다' },
          { title: '켜고 끈 일을 적는다', tag: '감사 로그', text: '본인에게도 알린다' },
        ],
      },
    ],
  },
  {
    title: '가짜 초소',
    from: [6],
    rows: [
      {
        parts: [
          { title: '사람은 속는다', tag: '피싱', text: '여섯 자리도 그대로 넘어간다' },
          {
            title: '브라우저가 간판을 읽는다',
            tag: 'WebAuthn',
            text: '주소가 다르면 서명하지 않는다',
            tone: 'link',
          },
        ],
      },
      {
        parts: [
          { title: '여러 기기로 옮겨진다', tag: '동기화', text: '계정을 잘 지켜야 한다' },
          { title: '밖으로 꺼낼 수 없다', tag: '보안 키', text: '두 개를 등록해 둔다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
