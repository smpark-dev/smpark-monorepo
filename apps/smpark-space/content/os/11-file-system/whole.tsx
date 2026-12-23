import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '이름을 찾는다',
      rows: [
        [
          {
            id: 'l2',
            title: '다른 이름을 적은 쪽지',
            tag: '심볼릭 링크',
            text: '원래 것이 없어지면 끊긴다',
            tone: 'accent',
          },
        ],
        [
          { id: 'dir', title: '목록에서 번호를 얻는다', tag: '디렉터리' },
          { id: 'l1', title: '같은 번호의 또 한 이름', tag: '하드 링크' },
        ],
        [
          {
            id: 'ino',
            title: '카드를 본다',
            tag: 'inode',
            text: '크기 · 주인 · 자리',
            tone: 'link',
          },
        ],
      ],
    },
    {
      title: '읽을까, 쓸까',
      rows: [
        [{ id: 'q', ask: true, title: '메모리에 있나?', tag: '페이지 캐시' }],
        [
          { id: 'hit', title: '바로 준다', tag: '빠르다', tone: 'link' },
          { id: 'blk', title: '책장에서 가져온다', tag: '블록', text: '느리다' },
        ],
      ],
    },
    {
      title: '쓴 것을 남긴다',
      rows: [
        [{ id: 'w', title: '반납대에 올린다', tag: 'write', text: '여기서 돌아온다' }],
        [{ id: 'must', ask: true, title: '꺼져도 남아야 하나?' }],
        [
          { id: 'later', title: '나중에 모아서', tag: '운영체제가 알아서' },
          { id: 'sync', title: '꽂힐 때까지 기다린다', tag: 'fsync', tone: 'accent' },
        ],
        [{ id: 'j', title: '일지에 먼저 적는다', tag: '저널링', text: 'WAL과 같은 생각' }],
      ],
    },
  ],
  edges: [
    { from: 'l1', to: 'ino' },
    { from: 'dir', to: 'ino' },
    { from: 'l2', to: 'dir', label: '이름을 다시 찾는다' },
    { from: 'ino', to: 'q' },
    { from: 'q', to: 'hit', label: '있다' },
    { from: 'q', to: 'blk', label: '없다' },
    { from: 'hit', to: 'w', label: '고쳤다면' },
    { from: 'blk', to: 'w', label: '고쳤다면' },
    { from: 'w', to: 'must' },
    { from: 'must', to: 'later', label: '아니다' },
    { from: 'must', to: 'sync', label: '그렇다' },
    { from: 'later', to: 'j' },
    { from: 'sync', to: 'j' },
  ],
};

const APART: IStage[] = [
  {
    title: '파일을 안전하게 바꾸기',
    rows: [
      {
        parts: [
          { title: '새로 쓴다', tag: '임시 파일' },
          { title: '내용부터 디스크로', tag: 'fsync' },
          { title: '이름을 한 번에 씌운다', tag: 'rename', tone: 'link' },
        ],
      },
    ],
  },
  {
    title: '이상한 일의 까닭',
    rows: [
      {
        parts: [
          { title: '지웠는데 용량이 그대로', tag: '열어 둔 프로그램' },
          { title: '남았는데 공간 없음', tag: 'inode 부족', text: 'df -i', tone: 'accent' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
