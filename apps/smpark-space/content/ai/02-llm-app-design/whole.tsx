import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '신입에게 준비해 줄 것',
    next: '일을 시작하면',
    rows: [
      {
        parts: [
          {
            title: '업무 설명서',
            tag: '시스템 프롬프트',
            text: '역할, 규칙과 이유, 예시(퓨샷)',
            tone: 'accent',
          },
          { title: '답변 양식', tag: '구조화 출력', text: 'JSON 스키마. 받은 뒤에도 코드로 검증' },
        ],
      },
    ],
  },
  {
    title: '문의 하나를 처리한다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '고객 문의', tag: '사용자 입력', text: '지시와 구분' },
          { title: '신입', tag: 'LLM', tone: 'link' },
          { title: '답', text: '양식대로' },
        ],
      },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '직접 못 하는 일은 쪽지로',
    from: [2],
    rows: [
      {
        chain: true,
        parts: [
          { title: '조회해 주세요', tag: '도구 호출', text: '부탁만 한다' },
          { title: '대신 해 준다', tag: '우리 코드', text: '권한 확인도 여기서', tone: 'accent' },
          { title: '결과를 알려 준다', text: '이어서 답한다' },
        ],
      },
    ],
  },
  {
    title: '늦거나 못 나올 때',
    from: [2],
    rows: [
      {
        parts: [
          { title: '쓰는 대로 보여 준다', tag: '스트리밍' },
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
    from: [2],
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
    title: '설명서를 고칠 때마다',
    from: [1],
    rows: [
      {
        chain: true,
        parts: [
          { title: '설명서를 고친다', tag: '프롬프트 버전' },
          { title: '같은 시험을 다시', tag: '평가 세트' },
          { title: '전과 견준다', text: '좋아졌을 때만 쓴다', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
