'use client';

// 공통 틀(layout)까지 깨졌을 때만 나온다. 이때는 전역 스타일도 없을 수 있어 직접 적는다
const GlobalError = ({ reset }: { reset: () => void }) => (
  <html lang='ko'>
    <body
      style={{ padding: 32, background: '#0a0b10', color: '#f5f5f6', fontFamily: 'sans-serif' }}
    >
      <h1>화면을 보여 주지 못했어요</h1>
      <p>잠깐 생긴 문제일 수 있어요.</p>
      <button type='button' onClick={reset}>
        다시 시도
      </button>
    </body>
  </html>
);

export default GlobalError;
