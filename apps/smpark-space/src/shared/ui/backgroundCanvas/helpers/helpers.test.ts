import { fitStars, randomStarOpacity, shootingStarSpeed } from './index';

describe('fitStars', () => {
  it('늘리거나 줄여도 있던 별은 그대로 둔다', () => {
    expect(fitStars(['a', 'b'], 4, () => 'new')).toEqual(['a', 'b', 'new', 'new']);
    expect(fitStars(['a', 'b', 'c'], 1, () => 'new')).toEqual(['a']);
  });
});

describe('randomStarOpacity', () => {
  it('늘 두 자리다', () => {
    jest.spyOn(Math, 'random').mockReturnValue(0.05);
    expect(randomStarOpacity()).toBe('05');
    jest.restoreAllMocks();
  });
});

describe('shootingStarSpeed', () => {
  it('휴대폰에서는 PC보다 느리게 떨어진다', () => {
    expect(shootingStarSpeed(375)).toBeLessThan(shootingStarSpeed(1280));
  });
});
