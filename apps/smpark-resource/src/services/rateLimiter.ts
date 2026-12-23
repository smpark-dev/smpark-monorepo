import { ApiError } from '@errors/ApiError';

type Limit = { max: number; windowMs: number };

/**
 * 정해진 시간에 몇 번까지인지 센다(고정 창). 넘으면 429와 다시 올 시간을 알려 준다.
 * 서버가 한 대라 메모리에 둔다. 서버를 다시 켜면 처음부터 센다.
 */
export const createRateLimiter = ({ max, windowMs }: Limit, now: () => number = Date.now) => {
  const windows = new Map<string, { count: number; resetAt: number }>();
  let nextSweepAt = now() + windowMs;

  return (key: string): void => {
    const time = now();
    // 지난 칸을 치운다. 안 치우면 다녀간 사람만큼 메모리가 계속 는다
    if (time >= nextSweepAt) {
      windows.forEach((window, name) => window.resetAt <= time && windows.delete(name));
      nextSweepAt = time + windowMs;
    }
    const current = windows.get(key);
    const window =
      current && current.resetAt > time ? current : { count: 0, resetAt: time + windowMs };
    if (window.count >= max) {
      throw new ApiError(429, 'too_many_requests', 'Too many requests', {
        'Retry-After': String(Math.ceil((window.resetAt - time) / 1000)),
      });
    }
    window.count += 1;
    windows.set(key, window);
  };
};

export type RateLimiter = ReturnType<typeof createRateLimiter>;
