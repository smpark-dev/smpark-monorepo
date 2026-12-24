import { DEFAULT_RANDOM_COLOR } from '@/shared/ui/backgroundCanvas/constants';

export function convertStarCount(width: number, count: number): number {
  return Math.floor((width / 10) * count);
}

export function randomStarSize(size: number): number {
  return Math.random() * 0.2 * size;
}

export function randomShootingStarSize(size: number): number {
  return Math.random() * 0.5 * size;
}

// 떨어지는 빠르기. 휴대폰처럼 좁은 화면을 같은 빠르기로 지나면 금세 사라지고 새것이 쏟아져서 늦춘다
export function shootingStarSpeed(width: number): number {
  return width < 640 ? 1 : 3;
}

// 색 뒤에 붙이는 투명도 두 자리(#FFFFFF + 07). 한 자리면 잘못된 색이 되어 앞 별의 색으로 그려진다
export function randomStarOpacity(): string {
  return String(Math.floor(Math.random() * 100)).padStart(2, '0');
}

// 있던 별은 그대로 두고 모자라면 더하고 남으면 뺀다
export function fitStars<T>(stars: T[], count: number, create: () => T): T[] {
  return count <= stars.length
    ? stars.slice(0, count)
    : [...stars, ...Array.from({ length: count - stars.length }, create)];
}

export function randomStarColor(): string {
  const colors = DEFAULT_RANDOM_COLOR;
  const index = Math.floor(Math.random() * colors.length); // 0 ~ 5
  return colors[index];
}
