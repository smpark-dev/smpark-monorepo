import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '공책을 만든다',
      rows: [
        [
          {
            id: 'form',
            title: '칸을 긋고 이름을 붙인다',
            tag: 'DDL',
            text: 'CREATE, ALTER',
            tone: 'link',
          },
        ],
        [
          { id: 'key', title: '한 사람을 짚는 칸', tag: '기본 키', text: '바뀌지 않는 번호로' },
          {
            id: 'link',
            title: '다른 공책을 가리키는 칸',
            tag: '외래 키',
            text: '없는 회원은 못 적는다',
          },
        ],
      ],
    },
    {
      title: '날마다 쓴다',
      rows: [
        [
          { id: 'write', title: '줄을 적고 고친다', tag: 'DML', text: 'INSERT, UPDATE' },
          { id: 'read', title: '골라서 읽는다', tag: 'SELECT', text: '두 공책을 이어 보기도' },
        ],
        [
          {
            id: 'commit',
            title: '확정하거나 없던 일로',
            tag: '커밋',
            text: '아니면 ROLLBACK',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '지운다',
      rows: [
        [{ id: 'q1', title: '남길 기록이 있나?', ask: true }],
        [
          {
            id: 'hide',
            title: '떠난 날짜만 적는다',
            tag: '소프트 삭제',
            text: '화면에서만 숨긴다',
            tone: 'accent',
          },
          { id: 'q2', title: '모든 줄인가?', ask: true },
        ],
        [
          { id: 'delete', title: '지우개로 한 줄씩', tag: 'DELETE', text: '두께는 그대로' },
          { id: 'truncate', title: '새 공책으로 간다', tag: 'TRUNCATE', text: '고를 수 없다' },
        ],
        [{ id: 'drop', title: '공책째 버린다', tag: 'DROP', text: '칸도 이름도 사라진다' }],
      ],
    },
  ],
  edges: [
    { from: 'form', to: 'key' },
    { from: 'form', to: 'link' },
    { from: 'key', to: 'write' },
    { from: 'link', to: 'read' },
    { from: 'write', to: 'commit' },
    { from: 'commit', to: 'q1' },
    { from: 'q1', to: 'hide', label: '예' },
    { from: 'q1', to: 'q2', label: '아니요' },
    { from: 'q2', to: 'delete', label: '아니요' },
    { from: 'q2', to: 'truncate', label: '예' },
    { from: 'truncate', to: 'drop', label: '표도 필요 없다' },
  ],
};

const APART: IStage[] = [
  {
    title: '한 사람을 짚는 말들',
    from: [1],
    rows: [
      {
        parts: [
          { title: '짚을 수 있는 칸 모두', tag: '후보 키', text: '번호, 이메일, 휴대폰' },
          { title: '뜻 없이 매긴 번호', tag: '대리 키', text: '이메일이 바뀌어도 그대로' },
        ],
      },
      {
        parts: [
          { title: '못 뽑힌 후보', tag: '대체 키', text: 'UNIQUE로 겹침만 막는다' },
          { title: '군더더기가 붙어도 된다', tag: '슈퍼 키', text: '(회원 번호, 이름)' },
        ],
      },
    ],
  },
  {
    title: '누가, 언제 확정하나',
    from: [2],
    rows: [
      {
        parts: [
          { title: '볼 수 있는 사람 정하기', tag: 'DCL', text: 'GRANT, REVOKE' },
          { title: '하루치를 끝맺기', tag: 'TCL', text: 'COMMIT, ROLLBACK' },
        ],
      },
    ],
  },
  {
    title: '물어보는 법',
    from: [2],
    rows: [
      {
        parts: [
          { title: '그대로 이어 붙인다', tag: 'UNION ALL', text: '빠르다' },
          { title: '같은 줄은 하나로', tag: 'UNION', text: '모두 견주느라 느리다' },
        ],
      },
      {
        parts: [
          { title: '있는지만 본다', tag: 'EXISTS', text: '줄이 늘지 않는다' },
          {
            title: '빈칸 하나에 0명',
            tag: 'NOT IN',
            text: '없는지는 NOT EXISTS로',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '유리창과 자동 장치',
    from: [2],
    rows: [
      {
        parts: [
          { title: '이름 붙인 질문', tag: '뷰', text: '열 때마다 새로 읽는다' },
          { title: '답을 찍어 둔다', tag: '머티리얼라이즈드 뷰', text: '다시 찍기 전엔 옛 값' },
        ],
      },
      {
        parts: [
          { title: '벽에 붙인 순서표', tag: '저장 프로시저', text: '이름을 불러 시킨다' },
          { title: '바뀌면 저절로 울린다', tag: '트리거', text: '코드에서 안 보인다' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
