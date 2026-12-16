import React from 'react';
import { PawnsposesPiece, type PieceCode } from '../components/chess/PawnsposesPiece';

/** Colours and pieces of each station, so a child finds it by sight. */
export const THEMES: Record<string, { from: string; to: string; pieces: PieceCode[] }> = {
  board: { from: '#2f9e6d', to: '#17603f', pieces: ['wr', 'wk'] },
  long: { from: '#4a8fe0', to: '#2552a8', pieces: ['wb', 'wq'] },
  short: { from: '#f08a4b', to: '#c2531c', pieces: ['wn', 'wp'] },
  names: { from: '#9a6fe0', to: '#5b36a8', pieces: ['wp', 'bp'] },
  values: { from: '#efb32f', to: '#bd7c0a', pieces: ['wq', 'wr'] },
  check: { from: '#e8647a', to: '#a92d4b', pieces: ['wk', 'bq'] },
  castle: { from: '#3b82c4', to: '#1e4f8a', pieces: ['wk', 'wr'] },
  ep: { from: '#e0873a', to: '#a85414', pieces: ['wp', 'bp'] },
  promo: { from: '#efb32f', to: '#b9770a', pieces: ['wp', 'wq'] },
  mix: { from: '#8d63d8', to: '#52308f', pieces: ['wk', 'wq'] },
  mate: { from: '#e8647a', to: '#a92d4b', pieces: ['wr', 'bk'] },
  back: { from: '#2f9e8f', to: '#146257', pieces: ['wr', 'bp'] },
  helper: { from: '#4a8fe0', to: '#2552a8', pieces: ['wk', 'wq'] },
  stale: { from: '#8d63d8', to: '#52308f', pieces: ['bk', 'wq'] },
  fork: { from: '#f08a4b', to: '#c2531c', pieces: ['wn', 'bq'] },
  pin: { from: '#3b82c4', to: '#1e4f8a', pieces: ['wb', 'bn'] },
  skewer: { from: '#2f9e6d', to: '#17603f', pieces: ['wr', 'bk'] },
  reveal: { from: '#9a6fe0', to: '#5b36a8', pieces: ['wn', 'wr'] },
  centre: { from: '#2f9e6d', to: '#17603f', pieces: ['wp', 'wp'] },
  develop: { from: '#4a8fe0', to: '#2552a8', pieces: ['wn', 'wb'] },
  safe: { from: '#efb32f', to: '#bd7c0a', pieces: ['wk', 'wr'] },
  avoid: { from: '#e8647a', to: '#a92d4b', pieces: ['wq', 'bn'] }
};

/** Levels 2 to 4 have their own colours and pieces: cool blues, then violets, then navy and gold. */
const GROWN: Record<number, { colours: [string, string][]; pieces: PieceCode[][] }> = {
  2: { colours: [['#2f86c9', '#17507f'], ['#26a69a', '#11675f'], ['#5b7fd6', '#2a3f8f'], ['#e08a3c', '#a5530f']], pieces: [['wr', 'wn'], ['wr', 'bp'], ['wb', 'bk'], ['wq', 'bk']] },
  3: { colours: [['#8a63d2', '#4b2f8f'], ['#4a8fe0', '#2552a8'], ['#c0567f', '#7d2a4d'], ['#2fa38a', '#146a57']], pieces: [['wb', 'wq'], ['wn', 'bq'], ['wr', 'bk'], ['wq', 'bk']] },
  4: { colours: [['#34508c', '#16254a'], ['#b8892a', '#6e4c0a'], ['#4b5563', '#1f2937'], ['#a33b54', '#5e1730']], pieces: [['wk', 'wq'], ['wr', 'bk'], ['wn', 'bq'], ['wq', 'bk']] }
};
const ORDER = ['learn', 'r1', 'r2', 'r3'];
const look = (id: string, level: number) => {
  const set = GROWN[level];
  // Stations of levels 2 to 4 are s1, s2, ...: they take the four looks in turn.
  const at = /^s\d+$/.test(id) ? (Number(id.slice(1)) - 1) % ORDER.length : ORDER.indexOf(id);
  if (!set || at < 0) return THEMES[id];
  return { from: set.colours[at][0], to: set.colours[at][1], pieces: set.pieces[at] };
};

export const themeStyle = (id: string, level = 1) =>
  ({ '--from': look(id, level)?.from ?? '#2f9e6d', '--to': look(id, level)?.to ?? '#17603f' }) as React.CSSProperties;

/** Two big pieces standing on a strip of board. */
export const StationArt: React.FC<{ id: string; level?: number }> = ({ id, level = 1 }) => (
  <span className="lp-art" aria-hidden="true">
    <span className="lp-art-floor" />
    {look(id, level).pieces.map((piece, index) => (
      <span key={index} className="lp-art-piece">
        <PawnsposesPiece piece={piece} fit />
      </span>
    ))}
  </span>
);

/** A cup with stars, for the checkpoint. */
export const Trophy: React.FC<{ won?: boolean }> = ({ won }) => (
  <svg viewBox="0 0 220 170" className="lp-trophy" aria-hidden="true">
    <circle cx="110" cy="82" r="72" fill="#fff" opacity="0.16" />
    <path d="M72 38H48c0 26 12 40 32 42M148 38h24c0 26-12 40-32 42" fill="none" stroke="#f6c445" strokeWidth="9" strokeLinecap="round" />
    <path d="M70 26h80v34c0 26-18 44-40 44S70 86 70 60z" fill="#f6c445" />
    <path d="M82 34v26c0 14 6 24 14 30" fill="none" stroke="#fff3c4" strokeWidth="7" strokeLinecap="round" />
    <path d="M101 102h18v22h-18z" fill="#d99a12" />
    <rect x="78" y="122" width="64" height="18" rx="6" fill="#d99a12" />
    <text x="110" y="62" fontSize="34" textAnchor="middle" dominantBaseline="central" fill="#8a5a00">{won ? '★' : '♔'}</text>
    {[[28, 30, 24], [188, 24, 30], [36, 122, 18], [186, 118, 22]].map(([x, y, size]) => (
      <text key={`${x}-${y}`} x={x} y={y} fontSize={size} textAnchor="middle" fill="#ffe08a">★</text>
    ))}
  </svg>
);
