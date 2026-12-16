import React from 'react';

/** Step 1: the player and a board. Step 2: a message on the phone. Step 3: done. */
export const BookingArt: React.FC<{ step: 1 | 2 | 3; className?: string }> = ({ step, className = 'h-auto w-full' }) => (
  <svg viewBox="0 0 200 150" className={className} aria-hidden="true">
    <circle cx={100} cy={75} r={70} fill="#fff" opacity={0.07} />
    {step === 1 && (
      <>
        <circle cx={55} cy={60} r={18} fill="#e7ac20" />
        <path d="M27 122c0-24 12-38 28-38s28 14 28 38z" fill="#e7ac20" />
        <rect x={98} y={62} width={68} height={68} rx={6} fill="#ecebdc" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={98 + (i % 4) * 17} y={62 + Math.floor(i / 4) * 34 + (i % 2) * 17} width={17} height={17} fill="#3f7355" />
        ))}
        <text x={132} y={46} fontSize={46} textAnchor="middle" fill="#fff">♘</text>
      </>
    )}
    {step === 2 && (
      <>
        <rect x={62} y={14} width={76} height={122} rx={14} fill="#ecebdc" />
        <rect x={68} y={26} width={64} height={96} rx={6} fill="#fff" />
        <rect x={74} y={36} width={42} height={16} rx={8} fill="#d8ddd6" />
        <rect x={84} y={60} width={42} height={16} rx={8} fill="#2e8b57" />
        <rect x={74} y={84} width={34} height={16} rx={8} fill="#d8ddd6" />
        <circle cx={142} cy={38} r={20} fill="#e7ac20" />
        <text x={142} y={39} fontSize={24} textAnchor="middle" dominantBaseline="central" fill="#14211a">♞</text>
      </>
    )}
    {step === 3 && (
      <>
        <circle cx={100} cy={75} r={42} fill="#2e8b57" />
        <path d="m80 76 14 14 28-30" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x={40} y={48} fontSize={28} textAnchor="middle" fill="#e7ac20">★</text>
        <text x={164} y={118} fontSize={22} textAnchor="middle" fill="#e7ac20">★</text>
      </>
    )}
  </svg>
);
