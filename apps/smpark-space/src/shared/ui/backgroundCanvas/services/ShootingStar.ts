import * as starFunc from '../helpers';

interface IShootingStarProps {
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  radius: number;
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

  // 한 걸음 옮기며 그린다. 화면 밖으로 나가면 새 별똥별을 만든다
  step(): void {
    this.advance();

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
    const speed = starFunc.shootingStarSpeed(this.canvas.width);
    const shootingStar: IShootingStarProps = {
      x: this.canvas.width * Math.random(),
      y: 0,
      // 왼쪽이나 오른쪽으로 비스듬히 떨어진다
      velocityX: (Math.random() - 0.5) * 24 * speed,
      velocityY: (Math.random() + 0.3) * 5 * speed,
      radius: starFunc.randomShootingStarSize(this.starSize),
      color: starFunc.randomStarColor(),
    };

    this.shootingStar = shootingStar;
  }

  // 지난 자리에서 지금 자리까지 선으로 긋는다. 빨라서 점으로 찍으면 꼬리가 점선처럼 끊긴다
  private advance(): void {
    if (!this.shootingStar || !this.ctx) return;
    const { x, y, velocityX, velocityY, radius, color } = this.shootingStar;
    this.shootingStar.x = x + velocityX;
    this.shootingStar.y = y + velocityY;

    this.ctx.beginPath();
    this.ctx.moveTo(x, y);
    this.ctx.lineTo(this.shootingStar.x, this.shootingStar.y);
    this.ctx.lineCap = 'round';
    this.ctx.lineWidth = radius * 2;
    this.ctx.strokeStyle = color;
    this.ctx.stroke();
  }
}

export default ShootingStar;
