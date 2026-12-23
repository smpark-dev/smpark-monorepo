import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '신입에게 건넨다',
      rows: [
        [
          {
            id: 'sys',
            title: '업무 설명서',
            tag: '시스템 프롬프트',
            text: '역할, 규칙과 이유, 예시(퓨샷)',
            tone: 'accent',
          },
          { id: 'usr', title: '고객 문의', tag: '사용자 입력', text: '지시와 구분' },
        ],
      ],
    },
    {
      title: '문의 처리',
      rows: [
        [{ id: 'llm', title: '읽고 판단한다', tag: 'LLM', tone: 'link' }],
        [{ id: 'q', title: '직접 못 하는 일인가?', text: '조회, 취소', ask: true }],
        [
          { id: 'tool', title: '쪽지로 부탁한다', tag: '도구 호출', text: '부탁만 한다' },
          { id: 'out', title: '양식대로 쓴다', tag: '구조화 출력', text: 'JSON 스키마' },
        ],
        [
          {
            id: 'code',
            title: '대신 해 준다',
            tag: '우리 코드',
            text: '권한 확인도 여기서',
            tone: 'accent',
          },
          { id: 'val', title: '양식이 맞나?', tag: '코드로 검증', ask: true },
        ],
        [{ id: 'ans', title: '손님에게 답한다', text: '스트리밍으로 쓰는 대로', tone: 'link' }],
      ],
    },
    {
      title: '설명서를 고칠 때마다',
      apart: true,
      rows: [
        [
          { id: 'v1', title: '설명서를 고친다', tag: '프롬프트 버전' },
          { id: 'v2', title: '같은 시험을 다시', tag: '평가 세트' },
        ],
        [{ id: 'v3', title: '전보다 좋아졌나?', ask: true }],
        [{ id: 'v4', title: '쓴다', tag: '배포', tone: 'accent' }],
      ],
    },
  ],
  edges: [
    { from: 'sys', to: 'llm' },
    { from: 'usr', to: 'llm' },
    { from: 'llm', to: 'q' },
    { from: 'q', to: 'tool', label: '그렇다' },
    { from: 'q', to: 'out', label: '아니다' },
    { from: 'tool', to: 'code' },
    { from: 'code', to: 'llm', label: '결과를 알려 준다', back: true, side: 'left' },
    { from: 'out', to: 'val' },
    { from: 'val', to: 'ans', label: '맞다' },
    { from: 'val', to: 'llm', label: '틀렸다', back: true },
    { from: 'v1', to: 'v2' },
    { from: 'v2', to: 'v3' },
    { from: 'v3', to: 'v4', label: '그렇다' },
    { from: 'v3', to: 'v1', label: '아니다', back: true, side: 'left' },
  ],
};

const APART: IStage[] = [
  {
    title: '늦거나 못 나올 때',
    rows: [
      {
        parts: [
          {
            title: '기다릴 시간을 정한다',
            tag: '시간 제한 · 재시도',
            text: '지수 백오프, 대체 경로',
          },
          { title: '돈 관리', tag: '캐시 · 사용량 제한' },
        ],
      },
    ],
  },
  {
    title: '손님이 몰래 지시를 섞으면',
    rows: [
      {
        parts: [
          {
            title: '입력 속 글을 지시로 따른다',
            tag: '프롬프트 인젝션',
            text: '권한은 모델이 아니라 코드가 막는다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '설명서가 길 때',
    rows: [
      {
        parts: [
          { title: '안 바뀌는 것을 앞에', tag: '프롬프트 캐싱', text: '읽어 둔 것을 다시 쓴다' },
        ],
      },
    ],
  },
  {
    title: '채팅으로 이어질 때',
    rows: [
      {
        parts: [
          { title: '지난 대화를 함께 건넨다', tag: '최근 대화 + 요약', text: '매번 잊기 때문' },
          { title: '사람에게 넘긴다', tag: '상담원 전환', text: '그때부터 신입은 멈춘다' },
        ],
      },
    ],
  },
  {
    title: '답에서 함께 볼 칸',
    rows: [
      {
        parts: [
          {
            title: '왜 끝났나',
            tag: 'stop_reason',
            text: '잘린 답도 200으로 온다',
            tone: 'accent',
          },
          { title: '얼마나 썼나', tag: 'usage', text: '비용의 근거' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
