import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '이름을 어디서 찾나',
    next: '방을 만들 때 선언부터 등록한다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '내 방', tag: '블록·함수', text: '먼저 찾는다', tone: 'accent' },
          { title: '바깥 방', tag: '바깥 함수', text: '없으면 여기' },
          { title: '건물 로비', tag: '전역', text: '그래도 없으면' },
        ],
      },
      {
        parts: [
          { title: '방의 울타리', tag: '스코프', text: '적힌 자리로 정해진다(렉시컬)' },
          { title: '방 한 칸', tag: '실행 컨텍스트', text: '함수를 부를 때 생긴다' },
        ],
      },
    ],
  },
  {
    title: '적기 전에 보면',
    next: '방에서 만든 함수를 밖으로 내보내면',
    rows: [
      {
        parts: [
          {
            title: '이름이 먼저 등록된다',
            tag: '호이스팅',
            text: '값은 그 줄에 가야 들어간다',
            tone: 'link',
          },
        ],
      },
      {
        parts: [
          { title: 'undefined', tag: 'var', text: '오류 없이 넘어간다' },
          { title: '오류', tag: 'let · const', text: '선언 줄 전까지가 TDZ', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '방 열쇠를 들고 나온 함수',
    next: '열쇠를 쥐고 있는 동안',
    rows: [
      {
        parts: [
          {
            title: '열쇠 = 만들어진 방과의 연결',
            tag: '클로저',
            text: '복사본이 아니라 언제나 지금 값을 본다',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '숨기기', tag: '비공개 값', text: '밖에서 못 고친다' },
          { title: '기억하기', tag: '콜백', text: '나중에 실행할 때 쓴다' },
        ],
      },
    ],
  },
  {
    title: '방을 치울 수 없다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '아무도 열쇠가 없다', text: '치워도 된다' },
          { title: '청소', tag: '가비지 컬렉션', text: '메모리를 돌려받는다', tone: 'link' },
        ],
      },
      {
        parts: [
          { title: '열쇠를 안 돌려줌', tag: '메모리 누수', text: '이벤트와 타이머를 해제한다' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '유명한 함정: 반복문',
    from: [3],
    rows: [
      {
        parts: [
          { title: '방 하나를 같이 씀', tag: 'var', text: '모두 마지막 값' },
          { title: '매번 새 방', tag: 'let', text: '각자 자기 값', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '파일도 방이다',
    rows: [
      {
        parts: [
          {
            title: '창문으로 원래 값을 본다',
            tag: '살아 있는 연결',
            text: 'import. 고칠 수는 없다',
          },
          {
            title: '열쇠를 함께 쓴다',
            tag: '공유된 환경',
            text: '큰 데이터가 함께 남는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
