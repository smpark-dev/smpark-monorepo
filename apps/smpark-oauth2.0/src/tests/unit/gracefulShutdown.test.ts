import http from 'node:http';

import { shutdownGracefully } from '@infrastructure/configs/gracefulShutdown';

import type { AddressInfo } from 'node:net';

/**
 * 종료 신호(SIGTERM)를 받았을 때:
 * 1) 처리 중이던 요청은 끝까지 응답하고
 * 2) 그다음 DB 같은 연결을 정리한 뒤
 * 3) 정상 종료(0)해야 한다.
 */
describe('종료 처리(graceful shutdown)', () => {
  const startSlowServer = async (delayMs: number) => {
    const server = http.createServer((_req, res) => {
      setTimeout(() => res.end('done'), delayMs);
    });
    await new Promise<void>((resolve) => {
      server.listen(0, '127.0.0.1', () => resolve());
    });
    const { port } = server.address() as AddressInfo;
    return { server, port };
  };

  const get = (port: number) =>
    new Promise<{ status?: number; body: string }>((resolve, reject) => {
      http
        .get({ host: '127.0.0.1', port, path: '/' }, (res) => {
          let body = '';
          res.on('data', (chunk) => {
            body += chunk;
          });
          res.on('end', () => resolve({ status: res.statusCode, body }));
        })
        .on('error', reject);
    });

  it('처리 중인 요청을 끝까지 응답한 뒤 연결을 정리하고 0으로 종료한다', async () => {
    const { server, port } = await startSlowServer(300);
    const order: string[] = [];

    const inFlight = get(port).then((res) => {
      order.push('response');
      return res;
    });
    await new Promise((r) => {
      setTimeout(r, 50); // 요청이 서버에 도착할 시간
    });

    const exitCode = await shutdownGracefully({
      server,
      cleanups: [
        async () => {
          order.push('cleanup');
        },
      ],
      timeoutMs: 5000,
    });

    const res = await inFlight;
    expect(res).toEqual({ status: 200, body: 'done' });
    expect(order).toEqual(['response', 'cleanup']);
    expect(exitCode).toBe(0);
  });

  it('정리가 제한 시간 안에 끝나지 않으면 1로 종료한다', async () => {
    const { server } = await startSlowServer(0);

    const exitCode = await shutdownGracefully({
      server,
      cleanups: [() => new Promise<void>(() => undefined)], // 끝나지 않는 정리
      timeoutMs: 200,
    });

    expect(exitCode).toBe(1);
  });

  it('정리 중 하나가 실패해도 나머지 정리는 계속하고 1로 종료한다', async () => {
    const { server } = await startSlowServer(0);
    const done: string[] = [];

    const exitCode = await shutdownGracefully({
      server,
      cleanups: [
        async () => {
          throw new Error('redis 종료 실패');
        },
        async () => {
          done.push('mongo');
        },
      ],
      timeoutMs: 1000,
    });

    expect(done).toEqual(['mongo']);
    expect(exitCode).toBe(1);
  });
});
