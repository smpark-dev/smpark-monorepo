import { BACKGROUND_COLOR } from '../constants';
import * as starFunc from '../helpers';

interface IStar {
  x: number;
  y: number;
  radius: number;
  startAngle: number;
  endAngle: number;
  color: string;
  opacity: number;
}

export class MilkyWay {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private initialStarCount: number;
  private starSize: number;
  private milkyWay: IStar[] = [];

  constructor(canvas: HTMLCanvasElement, starCount: number, starSize: number) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.initialStarCount = starCount;
    this.starSize = starSize;
    this.resize();
  }

  // 캔버스를 창 크기에 맞추고 별을 다시 놓는다
  resize(): void {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.createStars();
  }

  draw(): void {
    this.drawBackground();
    this.drawStars();
  }

  private createStars(): void {
    const starCount = starFunc.convertStarCount(this.canvas.width, this.initialStarCount);
    this.milkyWay = Array.from({ length: starCount }, () => ({
      x: Math.random() * this.canvas.width,
      y: Math.random() * this.canvas.height,
      radius: starFunc.randomStarSize(this.starSize),
      startAngle: 0,
      endAngle: Math.PI * 2,
      color: starFunc.randomStarColor(),
      opacity: starFunc.randomStarOpacity(),
    }));
  }

  private drawBackground(): void {
    if (!this.ctx) {
      return;
    }
    this.ctx.fillStyle = BACKGROUND_COLOR;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private drawStars(): void {
    this.milkyWay.forEach((star) => {
      if (this.ctx) {
        this.ctx.beginPath();
        this.ctx.arc(star.x, star.y, star.radius, star.startAngle, star.endAngle);
        this.ctx.fillStyle = `${star.color}${starFunc.randomStarOpacity()}`;
        this.ctx.fill();
      }
    });
  }
}
