import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Motion';
import { OFFERINGS } from './landingContent';

/** A small chess board; (0, 0) is its top left square. */
const Board: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => {
  const square = size / 4;
  return (
    <g>
      <rect x={x - 4} y={y - 4} width={size + 8} height={size + 8} rx={8} fill="#14211a" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={x + (i % 4) * square} y={y + Math.floor(i / 4) * square} width={square} height={square} fill={(i + Math.floor(i / 4)) % 2 ? '#3f7355' : '#ecebdc'} />
      ))}
    </g>
  );
};

const Piece: React.FC<{ x: number; y: number; glyph: string; size?: number; fill?: string }> = ({ x, y, glyph, size = 30, fill = '#14211a' }) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" dominantBaseline="central" fill={fill}>{glyph}</text>
);

/** Coach and student over one board. */
const Coaching = () => (
  <>
    <Board x={100} y={62} size={100} />
    <Piece x={137} y={99} glyph="♞" />
    <Piece x={162} y={149} glyph="♚" />
    <circle cx={45} cy={78} r={20} fill="#1f5138" />
    <path d="M14 150c0-27 14-44 31-44s31 17 31 44z" fill="#1f5138" />
    <circle cx={255} cy={94} r={17} fill="#d9a62e" />
    <path d="M229 160c0-24 12-38 26-38s26 14 26 38z" fill="#d9a62e" />
    <rect x={52} y={16} width={104} height={32} rx={16} fill="#fff" stroke="#d8ddd6" />
    <text x={104} y={33} fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="central" fill="#14211a">Why this move?</text>
  </>
);

/** A game graph with the one move that went wrong. */
const Analysis = () => (
  <>
    <rect x={30} y={22} width={240} height={136} rx={12} fill="#fff" stroke="#d8ddd6" />
    <line x1={44} y1={92} x2={256} y2={92} stroke="#e5e8e3" strokeDasharray="4 4" />
    <polyline points="46,92 76,84 106,88 136,70 166,74 186,132 216,124 254,130" fill="none" stroke="#1f5138" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
    <circle cx={186} cy={132} r={13} fill="#d0533a" opacity={0.2} />
    <circle cx={186} cy={132} r={7} fill="#d0533a" />
    <rect x={160} y={34} width={94} height={28} rx={14} fill="#d0533a" />
    <text x={207} y={49} fontSize={12} fontWeight={700} textAnchor="middle" dominantBaseline="central" fill="#fff">Mistake here</text>
  </>
);

/** A knight fork: the idea to find. */
const Practice = () => (
  <>
    <Board x={90} y={30} size={120} />
    <path d="M135 120 120 60M135 120 195 90" stroke="#d9a62e" strokeWidth={6} strokeLinecap="round" />
    <Piece x={135} y={135} glyph="♞" size={34} fill="#fff" />
    <Piece x={105} y={45} glyph="♛" size={34} />
    <Piece x={195} y={75} glyph="♜" size={34} />
    <circle cx={232} cy={44} r={20} fill="#2e8b57" />
    <path d="m222 44 7 7 13-14" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const ART = [Coaching, Analysis, Practice];

export const WhatWeDo: React.FC = () => (
  <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
    {OFFERINGS.map((item, index) => {
      const Art = ART[index];
      return (
        <li key={item.title} className="relative">
          <Reveal delay={index * 120}>
            <div className="rounded-3xl bg-[#f2f4ee] p-4">
              <svg viewBox="0 0 300 180" className="h-auto w-full" aria-hidden="true"><Art /></svg>
            </div>
            <div className="mt-5 flex items-center gap-3">
              <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-primary-900 text-sm font-bold text-white">{index + 1}</span>
              <h3 className="text-xl font-bold">{item.title}</h3>
            </div>
            <p className="mt-2 text-base leading-7 text-gray-600">{item.text}</p>
          </Reveal>
          {index < OFFERINGS.length - 1 && (
            <ArrowRight className="absolute -right-7 top-24 hidden h-6 w-6 text-gold-600 md:block" aria-hidden="true" />
          )}
        </li>
      );
    })}
  </ol>
);
