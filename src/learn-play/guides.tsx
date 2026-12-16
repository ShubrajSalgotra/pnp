import React from 'react';
import { PawnMascot } from '../components/ui/PawnMascot';

type Mood = 'happy' | 'thinking' | 'celebrating';

/** The guide's name and what each level looks like. */
export const GUIDES: Record<number, { name: string; label: string }> = {
  1: { name: 'Pip', label: 'Beginner' },
  2: { name: 'Rocky', label: 'Intermediate' },
  3: { name: 'Bishop Bea', label: 'Advanced' },
  4: { name: 'Kingsley', label: 'FIDE & Competitive' }
};

/** Two eyes and a mouth, at the given spots of a 100-wide drawing. */
const Face: React.FC<{ mood: Mood; eyeY: number; mouthY: number; gap?: number; ink?: string }> = ({ mood, eyeY, mouthY, gap = 9, ink = '#1d2b3f' }) => (
  <g>
    <circle cx={50 - gap - 6} cy={eyeY + 5} r="3.4" fill="#f9a8a8" fillOpacity="0.7" />
    <circle cx={50 + gap + 6} cy={eyeY + 5} r="3.4" fill="#f9a8a8" fillOpacity="0.7" />
    {mood === 'celebrating' ? (
      <>
        <path d={`M${50 - gap - 4} ${eyeY} q4 -5 8 0`} stroke={ink} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d={`M${50 + gap - 4} ${eyeY} q4 -5 8 0`} stroke={ink} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d={`M${50 - 6} ${mouthY} q6 9 12 0z`} fill="#b3402a" stroke={ink} strokeWidth="1.4" strokeLinejoin="round" />
      </>
    ) : (
      <>
        <circle cx={50 - gap} cy={eyeY} r="3" fill={ink} />
        <circle cx={50 - gap + 1.1} cy={eyeY - 1.2} r="1" fill="#fff" />
        <circle cx={50 + gap} cy={eyeY} r="3" fill={ink} />
        <circle cx={50 + gap + 1.1} cy={eyeY - 1.2} r="1" fill="#fff" />
        <path d={mood === 'thinking' ? `M${50 - 4} ${mouthY + 1} h8` : `M${50 - 5} ${mouthY} q5 5 10 0`} stroke={ink} strokeWidth="2" strokeLinecap="round" fill="none" />
      </>
    )}
  </g>
);

const Frame: React.FC<{ size: number; className?: string; children: React.ReactNode }> = ({ size, className = '', children }) => (
  <div className={`relative inline-flex shrink-0 select-none ${className}`} style={{ width: size, height: size }}>
    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-md" aria-hidden="true">
      <ellipse cx="50" cy="93" rx="34" ry="5.5" fill="#000" opacity="0.14" />
      {children}
    </svg>
  </div>
);

/** Rocky: a friendly rook, for intermediate players. */
const Rocky: React.FC<{ size: number; mood: Mood; className?: string }> = ({ size, mood, className }) => (
  <Frame size={size} className={className}>
    <defs>
      <linearGradient id="rkBody" x1="25" y1="15" x2="75" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#e4f0ff" />
        <stop offset="0.6" stopColor="#a9c6ee" />
        <stop offset="1" stopColor="#7a9fd4" />
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="87" rx="31" ry="7" fill="url(#rkBody)" stroke="#2b4c7e" strokeWidth="2" />
    <path d="M30 84 L34 46 H66 L70 84 Z" fill="url(#rkBody)" stroke="#2b4c7e" strokeWidth="2" strokeLinejoin="round" />
    <path d="M28 46 V18 H39 V27 H45 V18 H55 V27 H61 V18 H72 V46 Z" fill="url(#rkBody)" stroke="#2b4c7e" strokeWidth="2" strokeLinejoin="round" />
    <rect x="26" y="44" width="48" height="6" rx="3" fill="#c5daf5" stroke="#2b4c7e" strokeWidth="1.6" />
    <Face mood={mood} eyeY={36} mouthY={41} gap={10} ink="#17325c" />
    <path d="M40 66 h20 v12 h-20z" fill="#7a9fd4" opacity="0.35" />
  </Frame>
);

/** Bishop Bea: a calm bishop, for advanced players. */
const Bea: React.FC<{ size: number; mood: Mood; className?: string }> = ({ size, mood, className }) => (
  <Frame size={size} className={className}>
    <defs>
      <linearGradient id="bbBody" x1="25" y1="10" x2="75" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#f1eaff" />
        <stop offset="0.6" stopColor="#c3aef0" />
        <stop offset="1" stopColor="#9279d4" />
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="87" rx="30" ry="7" fill="url(#bbBody)" stroke="#4b2f8f" strokeWidth="2" />
    <path d="M32 84 C35 68 40 60 42 52 H58 C60 60 65 68 68 84 Z" fill="url(#bbBody)" stroke="#4b2f8f" strokeWidth="2" strokeLinejoin="round" />
    <ellipse cx="50" cy="52" rx="13" ry="3.6" fill="#e6dcff" stroke="#4b2f8f" strokeWidth="1.6" />
    <path d="M50 9 C68 22 70 42 61 52 H39 C30 42 32 22 50 9 Z" fill="url(#bbBody)" stroke="#4b2f8f" strokeWidth="2" strokeLinejoin="round" />
    <circle cx="50" cy="8" r="4" fill="#ffd966" stroke="#9a6b00" strokeWidth="1.4" />
    <path d="M57 16 L47 29" stroke="#4b2f8f" strokeWidth="3" strokeLinecap="round" />
    <Face mood={mood} eyeY={39} mouthY={45} ink="#2f1d63" />
  </Frame>
);

/** Kingsley: a king in a cape, for FIDE-level players. */
const Kingsley: React.FC<{ size: number; mood: Mood; className?: string }> = ({ size, mood, className }) => (
  <Frame size={size} className={className}>
    <defs>
      <linearGradient id="kgCape" x1="20" y1="40" x2="80" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#4a6bb0" />
        <stop offset="1" stopColor="#1b2a49" />
      </linearGradient>
      <linearGradient id="kgSkin" x1="30" y1="20" x2="70" y2="55" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff3df" />
        <stop offset="1" stopColor="#e9c59a" />
      </linearGradient>
      <linearGradient id="kgGold" x1="30" y1="6" x2="70" y2="28" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#ffe27a" />
        <stop offset="1" stopColor="#d98a0a" />
      </linearGradient>
    </defs>
    <ellipse cx="50" cy="87" rx="33" ry="7" fill="url(#kgCape)" stroke="#0f1a30" strokeWidth="2" />
    <path d="M24 84 C26 66 34 54 42 50 H58 C66 54 74 66 76 84 Z" fill="url(#kgCape)" stroke="#0f1a30" strokeWidth="2" strokeLinejoin="round" />
    <path d="M42 50 L50 66 L58 50" fill="#f4f1ea" stroke="#0f1a30" strokeWidth="1.6" strokeLinejoin="round" />
    <circle cx="50" cy="36" r="17" fill="url(#kgSkin)" stroke="#6b4a22" strokeWidth="2" />
    <path d="M32 24 L35 12 L43 19 L50 9 L57 19 L65 12 L68 24 Q50 28 32 24 Z" fill="url(#kgGold)" stroke="#8a5a00" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M50 2 V9 M46.5 5.5 H53.5" stroke="#8a5a00" strokeWidth="2.2" strokeLinecap="round" />
    <Face mood={mood} eyeY={36} mouthY={43} ink="#2a1a08" />
  </Frame>
);

/** The character who talks the student through a topic. Each level has its own. */
export const Guide: React.FC<{ level?: number; size?: number; mood?: Mood; className?: string }> = ({ level = 1, size = 96, mood = 'happy', className }) => {
  if (level === 2) return <Rocky size={size} mood={mood} className={className} />;
  if (level === 3) return <Bea size={size} mood={mood} className={className} />;
  if (level === 4) return <Kingsley size={size} mood={mood} className={className} />;
  return <PawnMascot size={size} mood={mood} className={className} />;
};
