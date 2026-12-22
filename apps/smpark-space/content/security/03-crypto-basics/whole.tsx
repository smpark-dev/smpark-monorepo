import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '무엇을 지키고 싶은가',
    rows: [
      {
        parts: [
          { title: '안 바뀌었나?', tag: '해시 함수' },
          { title: '못 읽게', tag: '암호화' },
          { title: '누가 보냈나?', tag: 'HMAC · 전자 서명' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '편지의 지문',
    rows: [
      {
        chain: true,
        parts: [
          { title: '편지', text: '아무 길이나' },
          {
            title: '지문',
            tag: '해시(SHA-256)',
            text: '늘 같은 길이. 되돌릴 수 없다',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          { title: '비밀번호에는', tag: '느린 해시', text: '빠른 해시는 하나씩 맞혀 보기 쉽다' },
        ],
      },
    ],
  },
  {
    title: '잠긴 상자',
    rows: [
      {
        parts: [
          {
            title: '같은 열쇠 하나',
            tag: '대칭키(AES)',
            text: '빠르다. 열쇠를 전하기 어렵다',
            tone: 'accent',
          },
          {
            title: '열쇠 한 쌍',
            tag: '공개키(RSA)',
            text: '전할 필요가 없다. 느리다',
            tone: 'link',
          },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '공개키로', text: '열쇠부터 안전하게 정한다' },
          {
            title: '대칭키로',
            tag: 'HTTPS가 이 방식',
            text: '내용을 빠르게 주고받는다',
            tone: 'accent',
          },
        ],
      },
      { parts: [{ title: '잠그면서 바뀐 것도 알아낸다', tag: '인증 암호화(AES-GCM)' }] },
    ],
  },
  {
    title: '보낸 사람을 확인하는 도장',
    rows: [
      {
        parts: [
          {
            title: '둘이 나눠 가진 도장',
            tag: 'HMAC',
            text: '비밀 값이 같다. 받는 쪽도 찍을 수 있다',
          },
          {
            title: '나만 가진 도장',
            tag: '전자 서명',
            text: '개인 키로 찍고 공개 키로 누구나 확인',
            tone: 'accent',
          },
        ],
      },
      {
        parts: [
          {
            title: '도장은 내용을 숨기지 않는다',
            tag: 'JWT',
            text: '누구나 읽을 수 있다. 바꾸면 들킨다',
          },
        ],
      },
    ],
  },
  {
    title: '보안이 아닌 것',
    rows: [
      { parts: [{ title: '글자 바꿔 적기', tag: 'Base64', text: '열쇠 없이 누구나 되돌린다' }] },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
