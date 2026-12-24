'use client';

import { useStarLevel, STAR_LEVEL } from '@/shared/lib';

// 렌즈 안에서 반사된 빛들. at은 해(0)에서 화면 반대쪽 끝(100)까지 이은 선 위의 자리(%), size는 보통일 때의 px
// turn은 한 번 움직이는 데 걸리는 초. 육각형은 그동안 한 바퀴 돌고(음수면 반시계 방향), 동그라미는 한 번 깜빡인다
// shape은 globals.css의 클래스 이름. 이어 붙여 만들면 Tailwind가 안 쓰는 것으로 보고 지운다
const GHOSTS = [
  { at: 9, size: 54, shape: 'flare-disc', color: '#ffb347', strength: 0.6, turn: 5 },
  { at: 17, size: 120, shape: 'flare-hexagon', color: '#ffd36b', strength: 0.5, turn: 22 },
  { at: 25, size: 30, shape: 'flare-disc', color: '#ffffff', strength: 0.95, turn: 7 },
  { at: 36, size: 76, shape: 'flare-hexagon', color: '#7fd6c2', strength: 0.5, turn: -28 },
  { at: 47, size: 40, shape: 'flare-disc', color: '#ff9d7a', strength: 0.5, turn: 6 },
  { at: 58, size: 150, shape: 'flare-hexagon', color: '#ffffff', strength: 0.7, turn: 34 },
  { at: 66, size: 62, shape: 'flare-disc', color: '#6fa8ff', strength: 0.6, turn: 8 },
  { at: 76, size: 110, shape: 'flare-hexagon', color: '#ff9ecb', strength: 0.5, turn: -18 },
  { at: 84, size: 46, shape: 'flare-disc', color: '#ffffff', strength: 0.9, turn: 5.5 },
  { at: 91, size: 300, shape: 'flare-ring', color: '#ffffff', strength: 0.75, turn: 40 },
  { at: 93, size: 180, shape: 'flare-hexagon', color: '#8f7bff', strength: 0.45, turn: 30 },
];

// 작게 고르면 빛들이 해 쪽으로 조금 모인다. 크게 고르면 자리는 그대로 두고 빛만 커진다
const spreadOf = (scale: number) => Math.min(1, 0.4 + 0.6 * scale);

// 해와 빛줄기도 함께 커지고 작아진다. 화면을 다 덮거나 없어지지 않게 절반만 따라간다
const sunScaleOf = (scale: number) => 0.5 + 0.5 * scale;

// 밝은 테마의 배경. 왼쪽 위의 강한 해와, 그 빛이 렌즈에 반사돼 한 줄로 늘어선 렌즈 플레어.
// 서버가 보낸 첫 화면부터 보이고, 어두운 테마에서는 CSS로 숨긴다(숨기면 움직임도 멈춘다).
// 옮기기·키우기·돌리기·투명도만 바꿔서, 화면을 다시 칠하지 않고 GPU가 움직인다(모양은 globals.css).
export const SunnySky = () => {
  const scale = useStarLevel() / STAR_LEVEL.normal;
  const spread = spreadOf(scale);
  const sunScale = sunScaleOf(scale);

  return (
    <div className='sunny-sky' aria-hidden='true'>
      <div className='sun-glow' style={{ scale: sunScale }} />
      {scale > 0 && (
        <div className='sun-flare'>
          <div className='sun-beams' style={{ scale: sunScale }} />
          <div className='flare-line'>
            {GHOSTS.map(({ at, size, shape, color, strength, turn }) => (
              // 화면만 한 칸을 제 크기의 몇 %만큼 옮기면, 그 왼쪽 위 모서리가 선 위의 자리가 된다
              <div
                key={at}
                className='flare-spot'
                style={{ translate: `${at * spread}% ${at * spread}%` }}
              >
                <div
                  className={shape}
                  style={{
                    width: size,
                    height: size,
                    margin: -size / 2,
                    color,
                    opacity: strength,
                    scale,
                    animationDuration: `${Math.abs(turn)}s`,
                    animationDirection: turn < 0 ? 'reverse' : 'normal',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
