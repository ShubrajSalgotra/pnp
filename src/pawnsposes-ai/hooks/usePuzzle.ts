import { useCallback, useEffect, useRef, useState } from 'react';
import type { Dests, PuzzleStep, Square } from '../types';
import type { Arrow, MarkKind } from '../components/Board';
import type { StatusKind } from '../components/ui';
import { PUZZLES } from '../data/puzzles';
import { fenAfter, sideToMove } from '../lib/chess';

export interface PuzzleOptions {
  /** First message, before the player moves. */
  intro?: string;
  /** Called once when the puzzle is solved. `clean` is false if the player missed or used the answer. */
  onSolve?: (clean: boolean) => void;
}

const NONE: PuzzleStep[] = [];
const sideName = (fen: string) => (sideToMove(fen) === 'w' ? 'White' : 'Black');
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Runs one of the built-in puzzles: checks moves, plays replies, gives hints. */
export function usePuzzle(key: string | PuzzleStep[], opts: PuzzleOptions = {}) {
  // A built-in puzzle name, or the steps themselves (keep that array stable between renders).
  const steps: PuzzleStep[] = typeof key === 'string' ? PUZZLES[key] || NONE : key;
  const [i, setI] = useState(0);
  const [fen, setFen] = useState(steps[0]?.fen || '8/8/8/8/8/8/8/8 w - - 0 1');
  const [dests, setDests] = useState<Dests | null>(steps[0]?.legal || null);
  const [lastMove, setLastMove] = useState<[Square, Square] | null>(null);
  const [locked, setLocked] = useState(false);
  const [status, setStatus] = useState<{ text: string; kind: StatusKind }>({ text: '', kind: '' });
  const [marks, setMarks] = useState<Record<Square, MarkKind>>({});
  const [arrows, setArrows] = useState<Arrow[]>([]);
  const [bounce, setBounce] = useState<{ from: Square; to: Square; n: number } | null>(null);
  const [solved, setSolved] = useState(false);
  const failed = useRef(false);
  const alive = useRef(true);
  const optsRef = useRef(opts);
  optsRef.current = opts;

  const reset = useCallback(() => {
    const s = steps;
    failed.current = false;
    setI(0);
    setFen(s[0]?.fen || '');
    setDests(s[0]?.legal || null);
    setLastMove(null);
    setLocked(false);
    setMarks({});
    setArrows([]);
    setSolved(false);
    setStatus({ text: optsRef.current.intro || (s[0] ? `Your turn. ${sideName(s[0].fen)} to move.` : ''), kind: '' });
  }, [steps]);

  useEffect(() => {
    alive.current = true;
    reset();
    return () => {
      alive.current = false;
    };
  }, [reset]);

  const onMove = useCallback(
    async (a: Square, c: Square) => {
      const st = steps[i];
      if (!st || locked) return;
      const u = a + c;
      const hit = st.accept.find((x) => x.slice(0, 4) === u);
      if (!hit) {
        failed.current = true;
        setBounce({ from: a, to: c, n: Date.now() });
        setStatus({ text: 'Great try! Want a hint?', kind: 'bad' });
        return;
      }
      setLocked(true);
      setArrows([]);
      setMarks({ [c]: 'ok' });
      setLastMove([a, c]);
      setFen(st.midFen && hit.length === 5 ? st.midFen : fenAfter(st.fen, hit));
      if (st.reply && steps[i + 1]) {
        setStatus({ text: 'Correct. Keep going.', kind: 'ok' });
        await sleep(650);
        if (!alive.current) return;
        const nx = steps[i + 1];
        setLastMove([st.reply.slice(0, 2), st.reply.slice(2, 4)]);
        setFen(nx.fen);
        setDests(nx.legal);
        setMarks({});
        setI(i + 1);
        setLocked(false);
        setStatus({ text: `Good. Now ${sideName(nx.fen)} again: what's next?`, kind: 'ok' });
        return;
      }
      setSolved(true);
      setStatus({ text: failed.current ? 'Solved!' : 'Solved first time!', kind: 'ok' });
      optsRef.current.onSolve?.(!failed.current);
    },
    [steps, i, locked],
  );

  const hint = useCallback(() => {
    const st = steps[i];
    if (!st) return;
    const from = st.accept[0].slice(0, 2);
    setMarks({ [from]: 'hint' });
    setStatus({ text: `Look at the piece on ${from}.`, kind: '' });
  }, [steps, i]);

  const answer = useCallback(() => {
    const st = steps[i];
    if (!st) return;
    failed.current = true;
    const u = st.accept[0];
    setArrows([{ from: u.slice(0, 2), to: u.slice(2, 4), color: '#1F7A4D' }]);
    setStatus({ text: 'Here is the move. Try playing it.', kind: '' });
  }, [steps, i]);

  return {
    exists: steps.length > 0,
    solved,
    status,
    hint,
    answer,
    reset,
    board: {
      fen,
      orientation: steps[0] ? sideToMove(steps[0].fen) : ('w' as const),
      dests,
      locked: locked || solved,
      lastMove,
      marks,
      arrows,
      bounce,
      onMove,
    },
  };
}
