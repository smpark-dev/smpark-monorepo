import { Whole } from '@content/whole';

import type { IStage } from '@content/whole';

const STAGES: IStage[] = [
  {
    title: '고치고, 올리고, 찍기',
    next: '한 장이 앨범에 붙는다',
    rows: [
      {
        chain: true,
        parts: [
          { title: '내 방', tag: '작업 폴더', text: '고친다' },
          { title: '촬영대', tag: '스테이징 영역', text: 'add로 올린다' },
          { title: '찰칵', tag: '커밋', text: 'commit으로 찍는다', tone: 'accent' },
        ],
      },
      {
        parts: [
          {
            title: '사진마다 붙는 번호',
            tag: '해시',
            text: '내용으로 계산한다. 하나만 바뀌어도 다른 번호',
          },
        ],
      },
    ],
  },
  {
    title: '내 앨범',
    next: '다른 사람과 나누려면',
    rows: [
      {
        chain: true,
        parts: [
          { title: 'A', text: '첫 사진' },
          { title: 'B', text: '앞은 A' },
          { title: 'C', text: '앞은 B', tone: 'accent' },
        ],
      },
      {
        parts: [
          { title: '가장 새 사진의 이름표', tag: '브랜치', text: '복사본이 아니다', tone: 'link' },
          { title: '지금 내가 일하는 곳', tag: 'HEAD' },
        ],
      },
    ],
  },
  {
    title: '공용 앨범',
    rows: [
      {
        parts: [
          { title: '올리기', tag: 'push' },
          { title: '받기만', tag: 'fetch' },
          { title: '받아서 합치기', tag: 'pull', tone: 'accent' },
        ],
      },
      { parts: [{ title: '함께 보는 앨범', tag: '원격 저장소', text: 'GitHub 등' }] },
    ],
  },
];

const APART: IStage[] = [
  {
    title: '되돌리기: 남에게 보여 줬나?',
    from: [2, 3],
    rows: [
      {
        parts: [
          { title: '아직 나만 안다', tag: 'reset', text: '이름표를 뒤로 옮긴다' },
          {
            title: '이미 올렸다',
            tag: 'revert',
            text: '반대로 바꾼 사진을 더한다',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '잃어버렸을 때',
    from: [2],
    rows: [
      {
        parts: [
          {
            title: '지나온 자리 기록',
            tag: 'reflog',
            text: '내 컴퓨터에만 있다. 찾아서 브랜치를 다시 붙인다',
          },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole stages={STAGES} apart={APART} />;
