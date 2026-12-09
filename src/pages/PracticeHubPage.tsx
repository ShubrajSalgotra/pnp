import React, { useEffect, useMemo, useRef, useState } from 'react';
import { buzz, celebrate } from '../utils/puzzleFx';
import { Chess } from 'chess.js';
import { Board } from '../pawnsposes-ai/components/Board';
import type { Arrow, MarkKind } from '../pawnsposes-ai/components/Board';
import { fenAfter, legalDests, sanOf, sideToMove, toUci } from '../pawnsposes-ai/lib/chess';
import { Icon, Status } from '../pawnsposes-ai/components/ui';
import { engine } from '../pawnsposes-ai/lib/engine';
import type { EngineResult } from '../pawnsposes-ai/types';
import type { StatusKind } from '../pawnsposes-ai/components/ui';
import puzzles from '../practice/puzzles.json';
import '../pawnsposes-ai/pawnsposes-ai.css';
import '../practice/practice.css';

interface Puzzle {
  id: string;
  topic: string;
  rating: number;
  fen: string;
  lastMove: string;
  moves: string[];
}

const ALL = puzzles as Puzzle[];
// Stockfish is served from our own site (public/stockfish).
engine.url = '/stockfish/stockfish.js';

const GROUPS: { name: string; topics: [string, string][] }[] = [
  { name: 'Checkmates', topics: [['mateIn1', 'Mate in 1'], ['mateIn2', 'Mate in 2'], ['backRankMate', 'Back-rank mate'], ['smotheredMate', 'Smothered mate']] },
  {
    name: 'Tactics',
    topics: [
      ['fork', 'Fork'], ['pin', 'Pin'], ['skewer', 'Skewer'], ['discoveredAttack', 'Discovered attack'],
      ['doubleCheck', 'Double check'], ['hangingPiece', 'Hanging piece'], ['trappedPiece', 'Trapped piece'],
      ['deflection', 'Deflection'], ['attraction', 'Attraction'], ['sacrifice', 'Sacrifice']
    ]
  },
  { name: 'Thinking', topics: [['quietMove', 'Quiet move'], ['defensiveMove', 'Defensive move']] },
  { name: 'Endgames', topics: [['advancedPawn', 'Advanced pawn'], ['pawnEndgame', 'Pawn endgame'], ['rookEndgame', 'Rook endgame']] },
  { name: 'Openings', topics: [['opening', 'Opening tactics']] }
];
const TOPIC_NAME: Record<string, string> = Object.fromEntries(GROUPS.flatMap((g) => g.topics));

const BANDS: [string, number, number][] = [
  ['All ratings', 0, 9999],
  ['Under 1200', 0, 1199],
  ['1200–1600', 1200, 1599],
  ['1600–2000', 1600, 1999],
  ['2000+', 2000, 9999]
];

const SOLVED_KEY = 'practice_solved';
const loadSolved = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(SOLVED_KEY) || '[]');
  } catch {
    return [];
  }
};

const square = (uci: string) => [uci.slice(0, 2), uci.slice(2, 4)] as [string, string];

const PracticeHubPage: React.FC = () => {
  const [topic, setTopic] = useState('all');
  const [band, setBand] = useState(0);
  const [idx, setIdx] = useState(0);
  const [solved, setSolved] = useState<string[]>(loadSolved);

  const list = useMemo(() => {
    const [, lo, hi] = BANDS[band];
    return ALL.filter((p) => (topic === 'all' || p.topic === topic) && p.rating >= lo && p.rating <= hi).sort(
      (a, b) => a.rating - b.rating
    );
  }, [topic, band]);

  useEffect(() => setIdx(0), [topic, band]);

  const markSolved = (id: string) =>
    setSolved((s) => {
      if (s.includes(id)) return s;
      const next = [...s, id];
      localStorage.setItem(SOLVED_KEY, JSON.stringify(next));
      return next;
    });

  const count = (t: string) => ALL.filter((p) => p.topic === t).length;
  const current = list[Math.min(idx, list.length - 1)];

  return (
    <div className="landing-font min-h-screen bg-white">
      <div className="ppai pr-page">
        <div className="pp-split">
          <div className="pp-top">
            <header className="pp-hero">
              <span className="pp-lbl">Practice</span>
              <h1>
                Puzzles by <span className="k">topic.</span>
              </h1>
              <p className="pp-sub">
                Pick a topic and a rating, then find the best move. Right-click and drag to draw arrows. {solved.length} of {ALL.length} solved.
              </p>
            </header>

            <label className="pr-filter">
              <span className="pp-lbl">Topic</span>
              <select value={topic} onChange={(e) => setTopic(e.target.value)} className="pp-in">
                <option value="all">All topics ({ALL.length})</option>
                {/* Topics without puzzles yet stay hidden */}
                {GROUPS.filter((g) => g.topics.some(([id]) => count(id) > 0)).map((g) => (
                  <optgroup key={g.name} label={g.name}>
                    {g.topics.filter(([id]) => count(id) > 0).map(([id, name]) => (
                      <option key={id} value={id}>
                        {name} ({count(id)})
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>

            <div className="pp-chips pr-bands" role="group" aria-label="Rating">
              {BANDS.map(([name], i) => (
                <button key={name} type="button" className={'pp-chip' + (i === band ? ' on' : '')} aria-pressed={i === band} onClick={() => setBand(i)}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          {current ? (
            <PuzzlePlay
              key={current.id}
              puzzle={current}
              position={`${Math.min(idx, list.length - 1) + 1} of ${list.length}`}
              solved={solved.includes(current.id)}
              onSolved={() => markSolved(current.id)}
              onPrev={idx > 0 ? () => setIdx(idx - 1) : undefined}
              onNext={idx < list.length - 1 ? () => setIdx(idx + 1) : undefined}
            />
          ) : (
            <div className="pp-bottom">
              <Status>No puzzles match these filters. Try another rating.</Status>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

interface PlayProps {
  puzzle: Puzzle;
  position: string;
  solved: boolean;
  onSolved: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

function PuzzlePlay({ puzzle, position, solved, onSolved, onPrev, onNext }: PlayProps) {
  const side = sideToMove(puzzle.fen);
  const [fen, setFen] = useState(puzzle.fen);
  const [ply, setPly] = useState(0);
  const [last, setLast] = useState<[string, string] | null>(square(puzzle.lastMove));
  const [locked, setLocked] = useState(false);
  const [marks, setMarks] = useState<Record<string, MarkKind>>({});
  const [arrows, setArrows] = useState<Arrow[]>([]);
  const [bounce, setBounce] = useState<{ from: string; to: string; n: number } | null>(null);
  const [status, setStatus] = useState<{ text: React.ReactNode; kind: StatusKind }>({
    text: `${side === 'w' ? 'White' : 'Black'} to move. Find the best move.`,
    kind: ''
  });
  const timer = useRef<number | undefined>(undefined);
  const boardRef = useRef<HTMLDivElement>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const done = ply >= puzzle.moves.length;
  const dests = useMemo(() => (locked && !done ? null : legalDests(fen)), [fen, locked, done]);
  const [analysis, setAnalysis] = useState<{ fen: string; result: EngineResult | null } | null>(null);

  useEffect(() => {
    if (!done) return;
    let alive = true;
    setAnalysis(null);
    engine.clear();
    void engine.eval(fen, null, 900).then((result) => alive && setAnalysis({ fen, result }));
    return () => {
      alive = false;
    };
  }, [done, fen]);

  /** Plays the move at `at`, then the opponent's reply, and reports when the line is finished. */
  const advance = (from: string, at: number) => {
    const move = puzzle.moves[at];
    const afterMine = fenAfter(from, move);
    setFen(afterMine);
    setLast(square(move));
    setArrows([]);
    setMarks({ [move.slice(2, 4)]: 'ok' });
    const reply = puzzle.moves[at + 1];
    if (!reply) {
      setPly(at + 1);
      setLocked(true);
      setStatus({ text: 'Solved! Well played.', kind: 'ok' });
      celebrate(boardRef.current, 0);
      onSolved();
      return;
    }
    setLocked(true);
    setStatus({ text: 'Good move. Keep going.', kind: 'ok' });
    timer.current = window.setTimeout(() => {
      setFen(fenAfter(afterMine, reply));
      setLast(square(reply));
      setMarks({});
      setPly(at + 2);
      setLocked(false);
    }, 500);
  };

  const onMove = (from: string, to: string) => {
    const mv = toUci(fen, from, to);
    if (!mv) return;
    if (done) {
      // Exploring after the puzzle: any legal move for either side.
      setFen(fenAfter(fen, mv.uci));
      setLast([from, to]);
      setMarks({});
      setArrows([]);
      return;
    }
    const expected = puzzle.moves[ply];
    // Any checkmate is accepted, as Lichess does.
    const mates = new Chess(fenAfter(fen, mv.uci)).isCheckmate();
    if (mv.uci.slice(0, 4) === expected.slice(0, 4) || mates) {
      if (mates && mv.uci.slice(0, 4) !== expected.slice(0, 4)) {
        setFen(fenAfter(fen, mv.uci));
        setLast([from, to]);
        setLocked(true);
        setPly(puzzle.moves.length);
        setStatus({ text: 'Checkmate! Solved.', kind: 'ok' });
        celebrate(boardRef.current, 0);
        onSolved();
        return;
      }
      advance(fen, ply);
      return;
    }
    setBounce({ from, to, n: Date.now() });
    buzz(boardRef.current);
    setMarks({ [to]: 'bad' });
    setStatus({ text: <>Not the move: <b>{mv.san}</b>. Try again.</>, kind: 'bad' });
  };

  const hint = () => {
    setMarks({ [puzzle.moves[ply].slice(0, 2)]: 'hint' });
    setStatus({ text: `Look at the piece on ${puzzle.moves[ply].slice(0, 2)}.`, kind: '' });
  };

  const showMove = () => {
    const move = puzzle.moves[ply];
    setArrows([{ from: move.slice(0, 2), to: move.slice(2, 4), color: '#1F7A4D' }]);
    setStatus({ text: <>The move is <b>{sanOf(fen, move)}</b>. Play it on the board.</>, kind: '' });
  };

  const restart = () => {
    window.clearTimeout(timer.current);
    setFen(puzzle.fen);
    setPly(0);
    setLast(square(puzzle.lastMove));
    setLocked(false);
    setMarks({});
    setArrows([]);
    setStatus({ text: `${side === 'w' ? 'White' : 'Black'} to move. Find the best move.`, kind: '' });
  };

  return (
    <>
      <div className="pp-boardcol" ref={boardRef}>
        <Board fen={fen} orientation={side} lastMove={last} dests={dests} locked={locked} onMove={onMove} marks={marks} arrows={arrows} bounce={bounce} />
      </div>
      <div className="pp-side pp-bottom">
        <span className={'pr-turn ' + side}>
          <i />
          {side === 'w' ? 'White' : 'Black'} to move
        </span>
        <span className="pp-lbl">
          Puzzle {position} · {TOPIC_NAME[puzzle.topic]} · rating {puzzle.rating}
          {solved ? ' · solved' : ''}
        </span>
        <Status kind={status.kind}>{status.text}</Status>
        {done && <EnginePanel fen={fen} analysis={analysis} onShowBest={(a) => setArrows([a])} />}
        <div className="pp-acts">
          {!done && (
            <>
              <button type="button" className="pp-btn ghost sm" onClick={hint}>
                <Icon name="bulb" /> Hint
              </button>
              <button type="button" className="pp-btn ghost sm" onClick={showMove}>
                <Icon name="eye" /> Show move
              </button>
            </>
          )}
          <button type="button" className="pp-btn ghost sm" onClick={restart}>
            <Icon name="redo" /> Retry
          </button>
        </div>
        <div className="pp-ctas">
          <button type="button" className="pp-btn ghost" disabled={!onPrev} onClick={onPrev}>
            Previous
          </button>
          <button type="button" className="pp-btn dark" disabled={!onNext} onClick={onNext}>
            Next puzzle <Icon name="arrow" />
          </button>
        </div>
      </div>
    </>
  );
}

/** Stockfish's view of the current position, from White's side. */
function EnginePanel({
  fen,
  analysis,
  onShowBest
}: {
  fen: string;
  analysis: { fen: string; result: EngineResult | null } | null;
  onShowBest: (arrow: Arrow) => void;
}) {
  const ready = analysis && analysis.fen === fen;
  const result = ready ? analysis!.result : null;
  // The engine scores from the side to move; flip to White's view.
  const sign = sideToMove(fen) === 'w' ? 1 : -1;
  const score = result
    ? result.score.mate != null
      ? `M${Math.abs(result.score.mate)}`
      : `${result.score.cp * sign >= 0 ? '+' : '−'}${(Math.abs(result.score.cp) / 100).toFixed(1)}`
    : null;
  const whiteShare = result
    ? result.score.mate != null
      ? (result.score.mate * sign > 0 ? 100 : 0)
      : Math.max(4, Math.min(96, 50 + (result.score.cp * sign) / 12))
    : 50;
  const over = new Chess(fen).isGameOver();

  return (
    <div className="pr-engine">
      <div className="pr-engine-head">
        <span className="pp-lbl">Stockfish analysis</span>
        <span className="pr-engine-score">{over ? 'Game over' : ready ? score ?? '—' : 'Thinking…'}</span>
      </div>
      <div className="pr-evalbar" aria-hidden="true">
        <i style={{ width: `${whiteShare}%` }} />
      </div>
      {result?.best && !over && (
        <p className="pp-note">
          Best move: <b>{sanOf(fen, result.best)}</b>{' '}
          <button type="button" className="pp-link" onClick={() => onShowBest({ from: result.best.slice(0, 2), to: result.best.slice(2, 4), color: '#1F7A4D' })}>
            show
          </button>
        </p>
      )}
      <p className="pp-note">Play any move for either side to explore.</p>
    </div>
  );
}

export default PracticeHubPage;
