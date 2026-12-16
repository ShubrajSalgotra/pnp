import React, { useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { PawnsposesPiece } from '../chess/PawnsposesPiece';
import type { ChessColor } from '../../utils/opponentOpeningBook';
import './opponent.css';

export type BotSetupProgress = {
  stage: 'fetch' | 'study' | 'ready';
  /** Games fetched or studied so far. */
  games: number;
  /** 0 to 100. */
  percent: number;
};

type Props = {
  username: string;
  /** Null while the player is still choosing. */
  progress: BotSetupProgress | null;
  error: string | null;
  onStart: (color: ChessColor, maxGames: number) => void;
  onCancel: () => void;
  onClose: () => void;
};

const GAME_CHOICES = [
  { count: 200, title: 'Quick', note: 'Ready fastest' },
  { count: 500, title: 'Deeper', note: 'Knows more of their moves' },
  { count: 1000, title: 'Full study', note: 'Takes the longest' },
];

const DRIFTERS = (['wn', 'bq', 'wr', 'bb', 'wk', 'bn', 'wp', 'bp'] as const).map((piece, index) => ({
  piece,
  left: `${4 + index * 12}%`,
  size: 70 + ((index * 37) % 60),
  duration: `${16 + ((index * 5) % 12)}s`,
  delay: `-${(index * 7) % 17}s`,
}));

const FLYING = Array.from({ length: 8 }, (_, index) => {
  const angle = (index / 8) * Math.PI * 2;
  return {
    x: `${Math.round(Math.cos(angle) * 210)}px`,
    y: `${Math.round(Math.sin(angle) * 105)}px`,
    r: `${index % 2 ? 40 : -40}deg`,
    delay: `${index * 0.3}s`,
  };
});

const BURST_COLORS = ['#34d399', '#fbbf24', '#38bdf8', '#f472b6', '#a78bfa'];

const BotFace: React.FC = () => (
  <svg viewBox="0 0 120 120" className="h-36 w-36 drop-shadow-2xl" aria-hidden="true">
    <line x1="60" y1="24" x2="60" y2="10" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
    <circle cx="60" cy="9" r="7" fill="#fbbf24" />
    <rect x="18" y="24" width="84" height="74" rx="24" fill="#f8fafc" />
    <rect x="30" y="40" width="60" height="34" rx="16" fill="#0f172a" />
    <circle className="op-eye" cx="46" cy="57" r="7" fill="#34d399" />
    <circle className="op-eye" cx="74" cy="57" r="7" fill="#34d399" />
    <path d="M47 85 q13 9 26 0" fill="none" stroke="#0f172a" strokeWidth="5" strokeLinecap="round" />
    <rect x="6" y="48" width="12" height="24" rx="6" fill="#fbbf24" />
    <rect x="102" y="48" width="12" height="24" rx="6" fill="#fbbf24" />
  </svg>
);

/** Full screen: choose a side and a number of games, then watch the bot study them. */
export const BotSetup: React.FC<Props> = ({ username, progress, error, onStart, onCancel, onClose }) => {
  const [color, setColor] = useState<ChessColor | null>(null);

  const headline =
    progress?.stage === 'ready'
      ? 'Ready to play!'
      : progress?.stage === 'study'
        ? `Learning how ${username} plays`
        : `Collecting ${username}’s games`;

  return (
    <div className="op-stage" role="dialog" aria-label={`Set up a game against ${username}`}>
      <div className="fixed inset-0 overflow-hidden" aria-hidden="true">
        {DRIFTERS.map((item) => (
          <span
            key={item.piece}
            className="op-drift"
            style={{ left: item.left, width: item.size, height: item.size, animationDuration: item.duration, animationDelay: item.delay }}
          >
            <PawnsposesPiece piece={item.piece} fit className="h-full w-full" />
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Back to opponents"
        title="Back to opponents"
        className="absolute right-5 top-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="relative flex min-h-full flex-col items-center justify-center px-4 py-10 text-center">
        {progress ? (
          <>
            <div className="relative flex h-72 w-full max-w-xl items-center justify-center">
              {progress.stage !== 'ready' ? (
                <>
                  {FLYING.map((card) => (
                    <span
                      key={card.delay}
                      className="op-card"
                      aria-hidden="true"
                      style={{ '--x': card.x, '--y': card.y, '--r': card.r, animationDelay: card.delay } as React.CSSProperties}
                    />
                  ))}
                  <span className="absolute h-52 w-52" aria-hidden="true">
                    <span className="op-ring" />
                  </span>
                </>
              ) : (
                Array.from({ length: 24 }, (_, index) => (
                  <span
                    key={index}
                    className="op-burst"
                    aria-hidden="true"
                    style={
                      {
                        backgroundColor: BURST_COLORS[index % BURST_COLORS.length],
                        '--x': `${Math.round(Math.cos((index / 24) * Math.PI * 2) * (130 + (index % 3) * 50))}px`,
                        '--y': `${Math.round(Math.sin((index / 24) * Math.PI * 2) * (100 + (index % 3) * 30))}px`,
                      } as React.CSSProperties
                    }
                  />
                ))
              )}
              <div className={`relative ${progress.stage === 'ready' ? 'op-jump' : 'op-float'}`}>
                <BotFace />
              </div>
            </div>

            <h1 className="font-display text-3xl font-extrabold" role="status">{headline}</h1>
            <p className="mt-2 text-lg tabular-nums text-emerald-100/80">
              {progress.games} game{progress.games === 1 ? '' : 's'} {progress.stage === 'fetch' ? 'found' : 'studied'}
            </p>
            <div className="mt-6 h-4 w-full max-w-md overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-amber-300 transition-all duration-500"
                style={{ width: `${progress.percent}%` }}
              />
            </div>
            {progress.stage !== 'ready' && (
              <button type="button" onClick={onCancel} className="mt-6 cursor-pointer text-sm font-semibold text-white/60 hover:text-white">
                Cancel
              </button>
            )}
          </>
        ) : !color ? (
          <div key="color" className="op-in w-full max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-300">vs {username}</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold">Pick your colour</h1>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {([
                { id: 'w', title: 'White', piece: 'wk', tone: 'bg-white text-slate-900' },
                { id: 'b', title: 'Black', piece: 'bk', tone: 'bg-slate-950 text-white ring-1 ring-white/20' },
              ] as const).map((side) => (
                <button
                  key={side.id}
                  type="button"
                  onClick={() => setColor(side.id)}
                  className={`group flex cursor-pointer flex-col items-center rounded-3xl p-8 shadow-2xl transition hover:-translate-y-2 ${side.tone}`}
                >
                  <span className="h-32 w-32 rounded-full bg-emerald-100 p-2 transition group-hover:scale-110 group-hover:-rotate-6">
                    <PawnsposesPiece piece={side.piece} fit className="h-full w-full" />
                  </span>
                  <span className="mt-4 font-display text-2xl font-extrabold">Play {side.title}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div key="games" className="op-in w-full max-w-3xl">
            <h1 className="font-display text-4xl font-extrabold">How many games should the bot study?</h1>
            <p className="mt-3 text-emerald-100/70">Newest games from the last 6 months.</p>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {GAME_CHOICES.map((choice, index) => (
                <button
                  key={choice.count}
                  type="button"
                  onClick={() => onStart(color, choice.count)}
                  className="group flex cursor-pointer flex-col items-center rounded-3xl bg-white p-7 text-slate-900 shadow-2xl transition hover:-translate-y-2"
                >
                  <span className="relative h-16 w-20" aria-hidden="true">
                    {Array.from({ length: index + 1 }, (_, layer) => (
                      <span
                        key={layer}
                        className="absolute left-3 h-12 w-14 rounded-lg border-2 border-white shadow transition group-hover:rotate-6"
                        style={{ bottom: layer * 8, background: layer % 2 ? '#fbbf24' : '#10b981' }}
                      />
                    ))}
                  </span>
                  <span className="mt-4 font-display text-4xl font-extrabold tabular-nums">{choice.count}</span>
                  <span className="mt-1 font-bold text-emerald-700">{choice.title}</span>
                  <span className="mt-1 text-sm text-slate-500">{choice.note}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setColor(null)}
              className="mt-8 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Change colour
            </button>
          </div>
        )}

        {error && (
          <p role="alert" className="mt-6 max-w-lg rounded-2xl bg-rose-500/20 px-5 py-3 text-sm font-semibold text-rose-100">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};
