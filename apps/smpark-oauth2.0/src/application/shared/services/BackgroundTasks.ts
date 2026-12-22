import { injectable } from 'inversify';

/**
 * 응답을 기다리게 하지 않고 뒤에서 하는 일(메일 보내기 등).
 * 서버를 끄기 전에 drain()으로 남은 일을 기다린다. 서버가 갑자기 죽으면 사라지므로,
 * 꼭 해야 하는 일이 아니라 사용자가 다시 요청할 수 있는 일에만 쓴다.
 */
@injectable()
class BackgroundTasks {
  private pending = new Set<Promise<void>>();

  // 실패해도 서버가 멈추지 않게 여기서 잡아 기록한다
  run(name: string, task: () => Promise<void>): void {
    const running = task()
      .catch((error) => console.error(`[background] ${name} 실패:`, error))
      .finally(() => this.pending.delete(running));
    this.pending.add(running);
  }

  async drain(): Promise<void> {
    await Promise.all(this.pending);
  }
}

export default BackgroundTasks;
