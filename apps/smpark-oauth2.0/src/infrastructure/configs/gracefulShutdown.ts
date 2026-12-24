import type { Server } from 'node:http';

/**
 * 종료 처리(graceful shutdown)
 *
 * 배포할 때 Docker는 옛 컨테이너에 SIGTERM을 보내고, 10초 안에 끝나지 않으면 강제로 끈다(SIGKILL).
 * 처리 코드가 없으면 Node는 신호를 받는 즉시 꺼져서, 처리 중이던 요청이 끊기고 DB 연결도 정리되지 않는다.
 *
 * 순서
 * 1. 새 요청은 받지 않고, 처리 중인 요청은 끝까지 응답한다 (server.close)
 * 2. 요청이 모두 끝나면 뒤에서 하던 일(메일 등)을 마저 하고(drain), DB 등의 연결을 정리한다 (cleanups)
 * 3. 제한 시간 안에 끝나지 않으면 기다리지 않고 실패(1)로 끝낸다 (Docker의 강제 종료보다 먼저)
 */

type Cleanup = () => Promise<void>;

interface ShutdownOptions {
  server: Server;
  // 연결을 닫기 전에 마쳐야 하는 일
  drain?: Cleanup;
  cleanups: Cleanup[];
  timeoutMs: number;
}

// 정리 과정을 실행하고 종료 코드(0: 정상, 1: 실패·시간 초과)를 돌려준다. process.exit는 부르는 쪽이 한다(테스트 가능하게).
export const shutdownGracefully = async ({
  server,
  drain,
  cleanups,
  timeoutMs,
}: ShutdownOptions): Promise<number> => {
  const work = (async () => {
    // 1. 새 연결을 막고, 처리 중인 요청이 끝날 때까지 기다린다
    const closed = new Promise<void>((resolve) => {
      server.close(() => resolve());
    });
    // keep-alive 연결은 응답을 마친 뒤에도 열려 있어서, 그냥 두면 close가 대기 시간(기본 5초)만큼 기다린다.
    // 기다리는 동안 요청이 없는(응답을 마친) 연결을 계속 닫아 준다
    server.closeIdleConnections();
    const sweeper = setInterval(() => server.closeIdleConnections(), 100);
    await closed;
    clearInterval(sweeper);

    await drain?.();

    // 2. 연결 정리: 하나가 실패해도 나머지는 계속한다
    const results = await Promise.allSettled(cleanups.map((cleanup) => cleanup()));
    const failed = results.filter((r): r is PromiseRejectedResult => r.status === 'rejected');
    failed.forEach((r) => console.error('[shutdown] 정리 실패:', r.reason));
    return failed.length === 0 ? 0 : 1;
  })();

  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise<number>((resolve) => {
    timer = setTimeout(() => {
      console.error(`[shutdown] ${timeoutMs}ms 안에 끝나지 않아 종료합니다`);
      resolve(1);
    }, timeoutMs);
  });

  const code = await Promise.race([work, timeout]);
  clearTimeout(timer);
  return code;
};

// SIGTERM(Docker 종료), SIGINT(Ctrl+C)를 받으면 한 번만 정리하고 프로세스를 끝낸다
export const registerGracefulShutdown = (options: ShutdownOptions): void => {
  let shuttingDown = false;

  const handle = async (signal: NodeJS.Signals) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(`[shutdown] ${signal} 받음: 처리 중인 요청을 마치고 연결을 정리합니다`);
    const code = await shutdownGracefully(options);
    console.log(`[shutdown] 종료 (code ${code})`);
    process.exit(code);
  };

  process.once('SIGTERM', handle);
  process.once('SIGINT', handle);
};
