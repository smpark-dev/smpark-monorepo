import { useEffect, useState } from 'react';

import type { Connection } from '../core';

// 잠깐 끊겼다 이어지는 것까지 알리면 글자가 깜빡인다
const NOTICE_DELAY_MS = 1_500;

export const useDisconnected = (connection: Connection) => {
  const [late, setLate] = useState(false);
  const down = connection === 'connecting' || connection === 'waiting';
  useEffect(() => {
    if (!down) return undefined;
    const timer = setTimeout(() => setLate(true), NOTICE_DELAY_MS);
    return () => {
      clearTimeout(timer);
      setLate(false);
    };
  }, [down]);
  return down && late;
};
