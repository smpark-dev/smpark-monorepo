import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '믿을 수 없는 길: 빈틈을 누가 메울까',
    rows: [
      {
        parts: [
          {
            title: '조각으로 나눠 보낸다',
            tag: '패킷',
            text: '버려지거나 순서가 바뀔 수 있다',
            tone: 'link',
          },
        ],
      },
      {
        parts: [
          { title: '꼼꼼한 등기우편', tag: 'TCP', text: '웹, 로그인, 파일', tone: 'accent' },
          { title: '바로 부치는 엽서', tag: 'UDP', text: '영상, 게임, DNS' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: 'TCP: 처음부터 끝까지',
    rows: [
      {
        chain: true,
        parts: [
          { title: '세 번 인사', tag: '3-way 핸드셰이크', text: 'SYN, SYN-ACK, ACK' },
          { title: '번호 붙여 보낸다', tag: '순서 번호' },
          { title: '네 번 인사', tag: '4-way 핸드셰이크', text: '끝난 뒤 잠깐 TIME_WAIT' },
        ],
      },
    ],
  },
  {
    title: 'TCP가 빠짐없이 보내는 법',
    rows: [
      {
        chain: true,
        parts: [
          { title: '받았어요', tag: 'ACK' },
          { title: '답이 없으면', tag: '재전송', text: '다시 보낸다', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '받는 쪽에 맞춘다', tag: '흐름 제어' },
          { title: '길에 맞춘다', tag: '혼잡 제어' },
        ],
      },
    ],
  },
  {
    title: 'UDP 위에 필요한 것만',
    rows: [{ parts: [{ title: '직접 챙기고 싶을 때', tag: 'QUIC', text: 'HTTP/3가 쓴다' }] }],
  },
  {
    title: '끊긴 연결이 쌓일 때',
    rows: [
      {
        parts: [
          { title: '기다리면 사라진다', tag: 'TIME_WAIT', text: '먼저 끊은 쪽' },
          { title: '안 닫은 우리 버그', tag: 'CLOSE_WAIT', text: '끊긴 쪽', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
