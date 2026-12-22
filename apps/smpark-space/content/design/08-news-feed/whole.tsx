import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '글을 쓴다',
      rows: [
        [{ id: 'p', title: '소식지를 낸다', tag: '글 저장', text: '작성자에게는 바로 성공' }],
        [{ id: 'q1', title: '구독자가 아주 많나?', ask: true }],
        [
          {
            id: 'push',
            title: '우편함에 미리 꽂는다',
            tag: '쓸 때 퍼뜨리기',
            text: '메시지 큐로 뒤에서',
            tone: 'link',
          },
          {
            id: 'pull',
            title: '가판대에만 둔다',
            tag: '읽을 때 모으기',
            text: '유명인 글, 캐시가 잘 듣는다',
          },
        ],
      ],
    },
    {
      title: '피드를 연다',
      rows: [
        [
          {
            id: 'mg',
            title: '우편함과 가판대를 합친다',
            tag: '하이브리드 팬아웃',
            text: '시각 순서로',
            tone: 'link',
          },
        ],
        [{ id: 'hy', title: '번호에 내용을 붙인다', tag: '채우기', text: '한꺼번에 가져온다' }],
        [
          {
            id: 'ck',
            title: '볼 수 있는 것만 남긴다',
            tag: '삭제, 차단 확인',
            text: '꽂을 때가 아니라 볼 때',
          },
        ],
      ],
    },
    {
      title: '보여 준다',
      rows: [
        [{ id: 'q2', title: '추천을 셈할 수 있나?', ask: true }],
        [
          { id: 'rk', title: '좋아할 것부터', tag: '랭킹', text: '후보 → 점수 → 다듬기' },
          { id: 'tm', title: '새것부터', tag: '시간순', text: '고장 나도 비지 않는다' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'p', to: 'q1' },
    { from: 'q1', to: 'push', label: '아니다' },
    { from: 'q1', to: 'pull', label: '그렇다' },
    { from: 'push', to: 'mg' },
    { from: 'pull', to: 'mg' },
    { from: 'mg', to: 'hy' },
    { from: 'hy', to: 'ck' },
    { from: 'ck', to: 'q2' },
    { from: 'q2', to: 'rk', label: '된다' },
    { from: 'q2', to: 'tm', label: '안 된다' },
  ],
};

const APART: IStage[] = [
  {
    title: '우편함',
    from: [1],
    rows: [
      {
        parts: [
          { title: '최근 500개만', tag: 'Redis 목록', text: '번호만 넣는다' },
          { title: '안 오는 사람', tag: '꽂지 않는다', text: '돌아오면 그때 만든다' },
        ],
      },
    ],
  },
  {
    title: '어긋나는 자리',
    from: [2],
    rows: [
      {
        parts: [
          { title: '방금 쓴 내 글', tag: '바로 끼워 넣기' },
          { title: '다음 화면', tag: '커서', text: '앞에 끼어들어도 안 흔들린다' },
        ],
      },
    ],
  },
  {
    title: '바탕에 있는 생각',
    rows: [
      {
        parts: [
          { title: '쓰는 모양과 읽는 모양', tag: 'CQRS' },
          { title: '일어난 일을 모두 적는다', tag: '이벤트 소싱', text: '꼭 함께 쓰지 않는다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
