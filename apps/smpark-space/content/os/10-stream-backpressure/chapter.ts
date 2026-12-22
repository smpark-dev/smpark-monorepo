import Note from './note.mdx';

import type { Chapter } from '@/entities/study';

const NODE = {
  title: 'Node.js — Backpressuring in Streams',
  url: 'https://nodejs.org/en/learn/modules/backpressuring-in-streams',
};
const API = {
  title: 'Node.js 문서 — Stream',
  url: 'https://nodejs.org/api/stream.html',
};
const WEB = {
  title: 'MDN — Streams API concepts',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/Streams_API/Concepts',
};
const TCP = {
  title: 'RFC 9293 — TCP',
  url: 'https://www.rfc-editor.org/rfc/rfc9293.html',
};
const RS = {
  title: 'Reactive Streams',
  url: 'https://www.reactive-streams.org/',
};
const WS = {
  title: 'MDN — WebSocket.bufferedAmount',
  url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/bufferedAmount',
};

export const streamBackpressure: Chapter = {
  slug: 'stream-backpressure',
  order: 10,
  title: '스트림과 백프레셔 — 양동이를 손에서 손으로',
  summary: '조각으로 흘려보내기, 버퍼의 한계, "잠깐" 신호, pipeline, TCP와 큐, 동시 실행 수',
  importance: 'good',
  goals: [
    '메모리보다 큰 파일을 다루는 방법을 설명할 수 있습니다.',
    '백프레셔가 무엇이고 어디서 끊기는지 말할 수 있습니다.',
    '한꺼번에 돌리는 일의 수를 정할 수 있습니다.',
  ],
  minutes: 14,
  prerequisites: '5장(동기·비동기 I/O), 네트워크 2장(TCP와 UDP)',
  Note,
  questions: [
    {
      id: 'large-file-download',
      level: 'practical',
      frequent: true,
      question: '메모리가 512MB인 서버에서 2GB 파일을 내려받게 하려면 어떻게 하나요?',
      answer: `파일을 모두 읽지 않고 스트림으로 작은 조각씩 읽어 응답으로 흘려보냅니다. 파일 크기와 상관없이 한 사람당 버퍼만큼만 메모리를 씁니다. pipeline으로 이어 받는 쪽이 느리면 읽기도 멈추게 하고, 연결이 끊기면 파일도 닫습니다.

이미 있는 정적 파일이라면 서버를 거치지 않는 편이 더 좋습니다. 저장소에서 잠깐만 유효한 주소를 만들어 주거나 CDN에 맡깁니다.`,
      keywords: ['조각으로 흘리기', '일정한 메모리', 'pipeline', '저장소 직접 받기'],
      followUps: ['what-is-backpressure'],
      sources: [API, NODE],
    },
    {
      id: 'what-is-backpressure',
      level: 'basic',
      frequent: true,
      question: '백프레셔란 무엇인가요?',
      answer: `받는 쪽이 느릴 때 그 신호가 거꾸로 전해져 보내는 쪽이 속도를 줄이는 것입니다. 이것이 없으면 둘 사이의 버퍼에 데이터가 끝없이 쌓여 메모리가 다 찹니다.

Node.js에서는 write가 false를 돌려주면 멈췄다가 drain 이벤트가 오면 다시 씁니다. 무시해도 오류가 나지 않아 놓치기 쉽습니다. pipeline을 쓰면 알아서 지킵니다.`,
      keywords: ['거꾸로 가는 신호', '버퍼가 쌓임', 'write와 drain', 'pipeline'],
      followUps: ['bigger-buffer'],
      sources: [NODE, WEB],
    },
    {
      id: 'bigger-buffer',
      level: 'basic',
      question: '버퍼나 큐를 크게 하면 해결되지 않나요?',
      answer: `잠깐 몰리는 것은 견디지만, 들어오는 속도가 늘 더 빠르면 넘칠 때를 미룰 뿐입니다. 그동안 안에서 기다린 데이터는 낡고, 서버가 꺼지면 많이 잃습니다.

보내는 쪽을 늦추거나, 새것이 옛것을 대신하는 데이터는 버리거나, 새 요청을 거절하거나, 처리하는 쪽을 늘려야 합니다. 버퍼에는 늘 끝을 정하고, 찼을 때 무엇을 할지 함께 정합니다.`,
      keywords: ['잠깐만 견딤', '늦추기·버리기·거절·늘리기', '끝 정하기'],
      sources: [RS, NODE],
    },
    {
      id: 'pipe-vs-pipeline',
      level: 'practical',
      question: 'Node.js의 pipe와 pipeline은 무엇이 다른가요?',
      answer: `둘 다 속도는 맞춰 줍니다. 다른 것은 실패할 때입니다. pipe는 읽는 쪽에서 오류가 나도 쓰는 쪽을 닫지 않아 열린 파일이나 연결이 남습니다. 스트림마다 오류를 따로 들어야 합니다.

pipeline은 어느 하나가 실패하거나 닫히면 모두 닫고, 오류를 한 곳에서 알려 줍니다. 프로미스 버전은 await로 끝을 기다릴 수 있습니다. 새 코드에서는 pipeline을 씁니다.`,
      keywords: ['실패 때 정리', '오류 한 곳', '프로미스', '자원 누수'],
      sources: [API, NODE],
    },
    {
      id: 'limit-concurrency',
      level: 'practical',
      frequent: true,
      question: '파일 만 개를 Promise.all로 한꺼번에 올리면 어떤 문제가 있나요?',
      answer: `만 개의 요청과 파일을 함께 열어 메모리와 연결이 모자라고, 상대 서버가 거절합니다. 하나가 실패하면 전체가 실패로 끝나지만 이미 시작한 나머지는 계속 돕니다.

일꾼을 여덟쯤 두고 한 목록에서 하나씩 가져가게 해 동시에 도는 수를 정합니다. 하나하나의 결과를 모아 실패한 것만 다시 합니다. 알맞은 수는 늘려 가며 재서 더 빨라지지 않는 곳으로 정합니다.`,
      keywords: ['동시 실행 수', '한 목록에서 가져가기', '부분 실패', '재서 정하기'],
      sources: [WEB, NODE],
    },
    {
      id: 'tcp-to-disk',
      level: 'advanced',
      question: '받는 사람의 네트워크가 느린 것을 서버의 파일 읽기는 어떻게 알까요?',
      answer: `받는 컴퓨터의 TCP 수신 버퍼가 차면 수신 윈도가 줄어 서버의 TCP가 전송을 멈춥니다. 그러면 서버 운영체제의 송신 버퍼가 차고, 응답 스트림의 버퍼도 찹니다. write가 false를 돌려주어 pipeline이 파일 읽기를 멈춥니다.

이 사슬에서 한 곳이라도 신호를 무시하면 거기에 쌓입니다. 앞에 프록시가 있으면 프록시가 먼저 다 받아 둘 수도 있습니다. 브라우저의 WebSocket처럼 신호가 없는 곳은 쌓인 양을 직접 봐야 합니다.`,
      keywords: ['수신 윈도', '송신 버퍼', 'write false', '끊기는 곳', 'bufferedAmount'],
      sources: [TCP, WS, NODE],
    },
    {
      id: 'mid-stream-error',
      level: 'advanced',
      question: '응답을 스트림으로 보내다가 중간에 오류가 나면 어떻게 알리나요?',
      answer: `상태 코드와 헤더는 이미 나가서 500으로 바꿀 수 없습니다. 연결을 비정상으로 끊어 받는 쪽이 덜 받았음을 알게 합니다. 조용히 끝내면 잘린 데이터를 온전한 줄 압니다.

받는 쪽에서 확인할 수 있게 마지막에 줄 수나 끝 표시를 두거나, 이벤트 형식이라면 오류 이벤트를 보냅니다. 중요한 파일이라면 먼저 다 만들어 저장한 뒤 받게 하는 편이 안전합니다.`,
      keywords: ['상태 코드는 이미 나감', '연결 끊기', '끝 표시', '먼저 만들기'],
      sources: [API, WEB],
    },
  ],
};
