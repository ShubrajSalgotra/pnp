import React, { useMemo } from 'react';

const COLOURS = ['#ffd34d', '#ff6b8b', '#4ac2ff', '#7be0a0', '#b48cff', '#ff9a4a'];

/** Two party poppers: bits of paper shoot up from both bottom corners and flutter down. */
export const Confetti: React.FC = () => {
  const bits = useMemo(
    () =>
      Array.from({ length: 56 }, (_, i) => {
        const left = i % 2 === 0;
        const rand = (min: number, max: number) => min + Math.random() * (max - min);
        return {
          key: i,
          style: {
            left: left ? '4%' : '96%',
            '--c': COLOURS[i % COLOURS.length],
            '--dx': `${(left ? 1 : -1) * rand(60, 360)}px`,
            '--up': `${-rand(220, 520)}px`,
            '--down': `${rand(-40, 120)}px`,
            '--r': `${rand(-540, 540)}deg`,
            '--d': `${rand(1.3, 2.1)}s`,
            '--w': `${rand(7, 12)}px`
          } as React.CSSProperties
        };
      }),
    []
  );
  return (
    <div className="lp-confetti" aria-hidden="true">
      {bits.map((bit) => (
        <span key={bit.key} style={bit.style} />
      ))}
    </div>
  );
};
