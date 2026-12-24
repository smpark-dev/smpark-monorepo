import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '도면',
      rows: [
        [{ id: 'code', title: '원하는 모습을 적는다', tag: 'IaC', text: '선언형' }],
        [{ id: 'pr', title: '다른 사람이 본다', tag: '풀 리퀘스트' }],
      ],
    },
    {
      title: '견주고 짓는다',
      rows: [
        [{ id: 'plan', title: '견적서를 만든다', tag: 'plan' }],
        [{ id: 'q', ask: true, title: '헐리는 것이 있나?', tag: 'destroy' }],
        [
          { id: 'stop', title: '멈추고 살핀다', tag: 'prevent_destroy', tone: 'accent' },
          { id: 'apply', title: '본 그대로 짓는다', tag: 'apply', tone: 'link' },
        ],
      ],
    },
    {
      title: '짓고 난 뒤',
      rows: [
        [{ id: 'state', title: '짝을 적어 둔다', tag: '상태 파일', text: '원격 · 잠금 · 버전' }],
        [{ id: 'd', ask: true, title: '실제와 같은가?', tag: '날마다 견준다' }],
        [
          { id: 'ok', title: '그대로 둔다', tag: 'No changes' },
          { id: 'dr', title: '누가 직접 바꿨다', tag: '드리프트', tone: 'accent' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'code', to: 'pr' },
    { from: 'pr', to: 'plan' },
    { from: 'plan', to: 'q' },
    { from: 'q', to: 'stop', label: '있다' },
    { from: 'q', to: 'apply', label: '없다' },
    { from: 'stop', to: 'code', label: '도면을 고친다', back: true, side: 'left' },
    { from: 'apply', to: 'state' },
    { from: 'state', to: 'd' },
    { from: 'd', to: 'ok', label: '같다' },
    { from: 'd', to: 'dr', label: '다르다' },
    { from: 'dr', to: 'code', label: '도면에 옮긴다', back: true, side: 'right' },
  ],
};

const APART: IStage[] = [
  {
    title: '클러스터에 배포할 때',
    rows: [
      {
        parts: [
          { title: '밖에서 밀어 넣는다', tag: 'CI 배포', text: 'CI가 열쇠를 쥔다' },
          { title: '안에서 가져온다', tag: 'GitOps', text: 'Argo CD', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '맡는 층이 다르다',
    rows: [
      {
        parts: [
          { title: '땅과 건물', tag: '테라폼' },
          { title: '입주한 가게', tag: 'Argo CD' },
          { title: '있는 서버 고치기', tag: 'Ansible' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
