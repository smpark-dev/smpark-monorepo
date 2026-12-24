import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '조립 설명서 쓰기',
    next: 'docker build',
    rows: [
      {
        parts: [
          { title: '조립 설명서', tag: 'Dockerfile', text: '무엇을 어떤 순서로 넣을지' },
          { title: '한 겹씩 쌓는다', tag: '레이어', text: '바뀐 겹부터 다시 만든다' },
        ],
      },
      {
        chain: true,
        parts: [
          { title: '잘 안 바뀌는 것 먼저', tag: '라이브러리 설치', text: '그대로 다시 쓴다(캐시)' },
          { title: '자주 바뀌는 것 나중', tag: '코드 복사', text: '여기부터 다시', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '고칠 수 없는 견본',
    next: 'docker push',
    rows: [
      {
        parts: [
          {
            title: '견본',
            tag: '이미지',
            text: '프로그램과 필요한 환경이 모두 들어 있다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '견본 보관소',
    next: 'docker pull · run',
    rows: [
      {
        parts: [
          {
            title: '보관소',
            tag: '레지스트리',
            text: 'Docker Hub, GHCR 등. 어느 서버든 같은 견본을 받는다',
          },
        ],
      },
    ],
  },
  {
    title: '똑같이 찍어 낸 트럭',
    rows: [
      {
        parts: [
          { title: '영업 중인 트럭', tag: '컨테이너', text: '견본 하나로 여러 대', tone: 'accent' },
          { title: '트럭 밖 창고', tag: '볼륨', text: '트럭을 버려도 남는다' },
        ],
      },
      {
        parts: [
          { title: '주차장 전기·수도', tag: '커널', text: '모든 트럭이 함께 쓴다', tone: 'link' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '건물을 통째로 짓는 방법과 비교',
    from: [4],
    rows: [
      {
        parts: [
          { title: '트럭', tag: '컨테이너', text: '커널을 함께 써서 가볍고 빨리 켜진다' },
          { title: '건물', tag: '가상 머신', text: '운영체제까지 따로. 분리가 강하고 무겁다' },
        ],
      },
    ],
  },
  {
    title: '여러 대를 다루는 도구',
    from: [4],
    rows: [
      {
        parts: [
          { title: '한 서버에서 한꺼번에', tag: 'Docker Compose', text: '앱 + DB + 캐시' },
          { title: '여러 서버에 나눠', tag: '쿠버네티스', text: '늘리고 살려 낸다' },
        ],
      },
    ],
  },
  {
    title: '이미지에 남기지 않기',
    rows: [
      {
        parts: [
          {
            title: '만들 때만 건네는 열쇠',
            tag: '빌드 시크릿',
            text: '지워도 아래 필름에는 남는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '맥에서 만든 견본',
    rows: [
      {
        parts: [
          {
            title: '작은 건물을 먼저 세운다',
            tag: '리눅스 가상 머신',
            text: '커널이 없는 컴퓨터에서',
          },
          {
            title: 'CPU 종류를 맞춘다',
            tag: '--platform',
            text: '안 맞으면 exec format error',
            tone: 'accent',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
