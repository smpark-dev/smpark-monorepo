import { debounce } from '@/shared/utils';

import { STARRY_NIGHT_OPTION } from '../constants';

import { MilkyWay } from './MilkyWay';
import ShootingStar from './ShootingStar';

// 1초에 30번 그린다. 배경이라 이 정도면 충분하고, 60번이나 120번 그리는 것보다 CPU를 덜 쓴다
const FRAME_MS = 1000 / 30;
// 화면이 켜지는 때가 딱 맞지 않아 조금 일러도 그린다
const TOLERANCE_MS = 4;
// 별똥별의 빠르기는 1초에 60번 옮기는 것을 기준으로 정했다
const STEPS_PER_FRAME = 2;

/** 별 배경. 반짝이는 별과 별똥별을 한 번의 화면 그리기에서 함께 그린다 */
export class StarryNight {
  private milkyWay: MilkyWay;
  private shootingStar: ShootingStar;
  private frame = 0;
  private drawnAt = 0;
  // 움직임을 줄여 달라고 설정한 사람에게는 멈춘 별만 보여 준다
  private calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  constructor(canvas: HTMLCanvasElement, level: number) {
    const { starCount, starSize, shootingStarSize } = STARRY_NIGHT_OPTION;
    this.milkyWay = new MilkyWay(canvas, starCount, starSize, level);
    this.shootingStar = new ShootingStar(canvas, shootingStarSize);
  }

  start(): void {
    window.addEventListener('resize', this.resize);
    this.calm.addEventListener('change', this.restart);
    this.restart();
  }

  stop(): void {
    cancelAnimationFrame(this.frame);
    window.removeEventListener('resize', this.resize);
    this.calm.removeEventListener('change', this.restart);
  }

  // 별의 양을 바꾼다. 움직이는 중이면 다음 그리기에 반영된다
  setLevel(level: number): void {
    this.milkyWay.setLevel(level);
    if (!this.calm.matches) return;
    this.milkyWay.clear();
    this.milkyWay.draw();
  }

  private restart = (): void => {
    cancelAnimationFrame(this.frame);
    this.milkyWay.draw();
    if (!this.calm.matches) this.frame = requestAnimationFrame(this.animate);
  };

  private resize = debounce(() => {
    this.milkyWay.resize();
    // 크기를 바꾸면 캔버스가 지워진다. 멈춘 별은 여기서 다시 그려야 한다
    this.milkyWay.draw();
  }, 200);

  private animate = (now: number): void => {
    this.frame = requestAnimationFrame(this.animate);
    if (now - this.drawnAt < FRAME_MS - TOLERANCE_MS) return;
    this.drawnAt = now;
    this.milkyWay.draw();
    for (let step = 0; step < STEPS_PER_FRAME; step += 1) this.shootingStar.step();
  };
}
