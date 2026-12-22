import { Whole } from '@content/whole';

import type { IMap, IStage } from '@content/whole';

const MAP: IMap = {
  groups: [
    {
      title: '들어가서 둘러본다',
      rows: [
        [{ id: 'ss', title: '열쇠로 들어간다', tag: 'ssh' }],
        [
          {
            id: 'q1',
            title: '무엇이 모자란가?',
            tag: 'uptime, nproc',
            text: '부하 평균을 CPU 수와 견준다',
            ask: true,
          },
        ],
        [
          { id: 'c', title: '계산이 밀렸다', tag: 'top' },
          { id: 'm', title: '자리가 모자라다', tag: 'free -h', text: 'available을 본다' },
          { id: 'd', title: '창고가 찼다', tag: 'df -h', text: 'du로 큰 폴더를' },
        ],
      ],
    },
    {
      title: '까닭을 찾는다',
      rows: [
        [{ id: 'lg', title: '일지를 읽는다', tag: 'journalctl, tail -f', text: 'grep으로 거른다' }],
        [{ id: 'q2', title: '끝내야 하나?', ask: true }],
      ],
    },
    {
      title: '끝낸다',
      rows: [
        [
          { id: 'no', title: '서버 밖을 본다', tag: 'DB, 외부 API' },
          {
            id: 't',
            title: '정리하고 나가 달라고 한다',
            tag: 'SIGTERM',
            text: 'kill',
            tone: 'link',
          },
        ],
        [{ id: 'q3', title: '나갔나?', ask: true }],
        [
          {
            id: 'k',
            title: '강제로 끝낸다',
            tag: 'SIGKILL',
            text: 'kill -9, 종료 코드 137',
            tone: 'accent',
          },
          { id: 'sd', title: '다시 띄운다', tag: 'systemd', text: '죽으면 되살린다' },
        ],
      ],
    },
  ],
  edges: [
    { from: 'ss', to: 'q1' },
    { from: 'q1', to: 'c' },
    { from: 'q1', to: 'm' },
    { from: 'q1', to: 'd' },
    { from: 'c', to: 'lg' },
    { from: 'm', to: 'lg' },
    { from: 'd', to: 'lg' },
    { from: 'lg', to: 'q2' },
    { from: 'q2', to: 'no', label: '아니다' },
    { from: 'q2', to: 't', label: '그렇다' },
    { from: 't', to: 'q3' },
    { from: 'q3', to: 'k', label: '버틴다' },
    { from: 'q3', to: 'sd', label: '나갔다' },
    { from: 'k', to: 'sd' },
  ],
};

const APART: IStage[] = [
  {
    title: '누가 열 수 있나',
    rows: [
      {
        parts: [
          { title: '권한을 바꾼다', tag: 'chmod 750', text: '읽기 4, 쓰기 2, 실행 1' },
          { title: '주인을 바꾼다', tag: 'chown' },
          { title: '누구나 고친다', tag: '777', text: '쓰지 않는다', tone: 'accent' },
        ],
      },
    ],
  },
  {
    title: '작은 명령을 잇는다',
    rows: [
      {
        parts: [
          { title: '앞의 출력을 뒤로', tag: '파이프', text: 'sort, uniq -c' },
          { title: '오류도 파일로', tag: '2>&1', text: 'stdout 뒤에 적는다' },
        ],
      },
    ],
  },
  {
    title: '밖에서 안 들어올 때',
    rows: [
      {
        parts: [
          { title: '기다리는 포트', tag: 'ss -tlnp' },
          {
            title: '이 서버 안에서만',
            tag: '127.0.0.1',
            text: '밖에서 받으려면 0.0.0.0',
            tone: 'accent',
          },
        ],
      },
    ],
  },
  {
    title: '이상한 디스크',
    rows: [
      {
        parts: [
          { title: '지웠는데 안 빈다', tag: 'lsof +L1', text: '열어 둔 프로세스가 있다' },
          { title: '개수가 다 찼다', tag: 'df -i' },
        ],
      },
    ],
  },
];

export const WholePicture = () => <Whole map={MAP} apart={APART} />;
