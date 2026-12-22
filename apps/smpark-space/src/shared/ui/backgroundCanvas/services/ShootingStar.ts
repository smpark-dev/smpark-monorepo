import * as starFunc from '../helpers';

interface IShootingStarProps {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  radius: number;
  startAngle: number;
  endAngle: number;
  color: string;
}

class ShootingStar {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private starSize: number;
  private shootingStar: IShootingStarProps | null = null;

  constructor(canvas: HTMLCanvasElement, starSize: number) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.starSize = starSize;
    this.createShootingStar();
  }

  // 그리고 한 걸음 옮긴다. 화면 밖으로 나가면 새 별똥별을 만든다
  step(): void {
    this.drawShootingStar();
    this.moveShootingStar();

    if (
      this.shootingStar &&
      (this.shootingStar.x < 0 ||
        this.shootingStar.x > this.canvas.width ||
        this.shootingStar.y > this.canvas.height)
    ) {
      this.createShootingStar();
    }
  }

  private createShootingStar(): void {
    const shootingStar: IShootingStarProps = {
      x: this.canvas.width * Math.random(),
      y: 0,
      velocityX: Math.random() * 12,
      velocityY: (Math.random() + 0.3) * 5,
      radius: starFunc.randomShootingStarSize(this.starSize),
      startAngle: 0,
      endAngle: Math.PI * 2,
      color: starFunc.randomStarColor(),
    };

    this.shootingStar = shootingStar;
  }

  private drawShootingStar(): void {
    if (this.shootingStar && this.ctx) {
      this.ctx.beginPath();
      this.ctx.arc(
        this.shootingStar.x,
        this.shootingStar.y,
        this.shootingStar.radius,
        0,
        Math.PI * 2,
      );
      this.ctx.closePath();
      this.ctx.fillStyle = this.shootingStar.color;
      this.ctx.fill();
    }
  }

  private moveShootingStar(): void {
    if (this.shootingStar) {
      const vx = Math.floor(this.shootingStar.velocityX);

      if (vx % 2 === 0) {
        // 좌로 이동
        this.shootingStar.x -= this.shootingStar.velocityX;
      } else {
        // 우로 이동
        this.shootingStar.x += this.shootingStar.velocityX;
      }
      // 낙하 속도
      this.shootingStar.y += this.shootingStar.velocityY;
    }
  }
}

export default ShootingStar;
