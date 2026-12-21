import { DEFAULT_STARRY_NIGHT } from '../constants';

import { MilkyWay } from './MilkyWay';
import MilkyWayBuilder from './MilkyWayBuilder';
import ShootingStar from './ShootingStar';
import ShootingStarBuilder from './ShootingStarBuilder';

interface IStarryNightOptions {
  starCount: number;
  starSize: number;
  shootingStarSize: number;
}

export class StarryNight {
  private options: IStarryNightOptions;
  // 그리고 있는 애니메이션. 지울 때 이 인스턴스를 멈춰야 한다.
  private milkyWay: MilkyWay | null = null;
  private shootingStar: ShootingStar | null = null;

  constructor(options: Partial<IStarryNightOptions> = {}) {
    this.options = {
      starCount: options.starCount ?? DEFAULT_STARRY_NIGHT.starCount,
      starSize: options.starSize ?? DEFAULT_STARRY_NIGHT.starSize,
      shootingStarSize: options.shootingStarSize ?? DEFAULT_STARRY_NIGHT.shootingStarSize,
    };
  }

  draw(canvas: HTMLCanvasElement) {
    this.milkyWay = new MilkyWayBuilder()
      .setStarCount(this.options.starCount)
      .setStarSize(this.options.starSize)
      .build(canvas);

    this.shootingStar = new ShootingStarBuilder() //
      .setShootingStarSize(this.options.shootingStarSize) //
      .build(canvas);
  }

  // 예전에는 새 인스턴스를 만들어 멈추려 해서, 실제로 돌고 있던 애니메이션은 멈추지 않았다.
  // 그리고 있는 인스턴스를 직접 멈춘다.
  clear() {
    this.milkyWay?.stop();
    this.shootingStar?.stop();
    this.milkyWay = null;
    this.shootingStar = null;
  }
}
