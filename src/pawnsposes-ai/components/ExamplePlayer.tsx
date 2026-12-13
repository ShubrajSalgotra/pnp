import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { Example, Square } from '../types';
import { Board } from './Board';
import { Icon, Status } from './ui';

interface Props {
  ex: Example;
  /** Show the full move list beside the board. */
  showMoves?: boolean;
  /** Called when the player reaches the last move (or move 10 of a master game). */
  onFinished?: () => void;
  /** Shown beside the board, above and below the move note. */
  top?: ReactNode;
  bottom?: ReactNode;
  /** Set false when several boards share a page, so arrow keys don't move them all. */
  keys?: boolean;
}

/** Steps through an annotated example, move by move. Arrow keys work too. */
export function ExamplePlayer({ ex, showMoves, onFinished, top, bottom, keys = true }: Props) {
  const [t, setT] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const n = ex.moves.length;

  useEffect(() => setT(0), [ex]);

  const go = (k: number) => setT((cur) => (k < 0 || k > n ? cur : k));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName || '';
      if (/input|textarea|select/i.test(tag)) return;
      if (!root.current || !root.current.isConnected) return;
      if (e.key === 'ArrowRight') setT((c) => Math.min(n, c + 1));
      if (e.key === 'ArrowLeft') setT((c) => Math.max(0, c - 1));
    };
    if (!keys) return;
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [n, keys]);

  const finishedRef = useRef(onFinished);
  finishedRef.current = onFinished;
  useEffect(() => {
    if (n && (t === n || (ex.gi != null && t >= 10))) finishedRef.current?.();
  }, [t, n, ex.gi]);

  const mv = t ? ex.moves[t - 1] : null;
  const fen = mv ? mv.fen : ex.fen;
  const last: [Square, Square] | null = mv ? [mv.uci.slice(0, 2), mv.uci.slice(2, 4)] : null;

  const whiteFirst = ex.fen.split(' ')[1] !== 'b';
  const startNo = +ex.fen.split(' ')[5] || 1;
  const label = (k: number) => {
    const isW = whiteFirst ? k % 2 === 0 : k % 2 === 1;
    const no = startNo + Math.floor((k + (whiteFirst ? 0 : 1)) / 2);
    return `${no}${isW ? '.' : '…'}${ex.moves[k].san}`;
  };
  const note = t ? ex.notes[t - 1] : '';

  const rows = useMemo(() => {
    const out: { no: number; w?: number; b?: number }[] = [];
    let k = 0,
      no = startNo;
    if (!whiteFirst && n) {
      out.push({ no, b: 0 });
      k = 1;
      no++;
    }
    for (; k < n; k += 2, no++) out.push({ no, w: k, b: k + 1 < n ? k + 1 : undefined });
    return out;
  }, [n, startNo, whiteFirst]);

  return (
    <div className={'pp-explayer fit' + (showMoves ? ' wide' : '')} ref={root}>
      <div className="pp-exboard">
        <Board
          fen={fen}
          orientation={ex.side}
          lastMove={last}
          arrows={last ? [{ from: last[0], to: last[1] }] : []}
          ariaLabel={`${ex.title}, move ${t} of ${n}`}
        />
        {n > 0 && (
        <div className="pp-ctrl">
          <button type="button" onClick={() => go(0)} aria-label="Back to the start">
            <Icon name="redo" />
          </button>
          <button type="button" onClick={() => go(t - 1)} disabled={!t} aria-label="Previous move">
            <Icon name="back" />
          </button>
          <span className="pg">
            {t} / {n}
          </span>
          <button type="button" onClick={() => go(t + 1)} disabled={t >= n} aria-label="Next move">
            <Icon name="arrow" />
          </button>
        </div>
        )}
      </div>
      <div className="pp-exside">
        {top}
        {(n > 0 || ex.intro) && (
        <Status kind={n && t === n ? 'ok' : ''}>
          {t ? (
            <>
              <span className="mvn">{label(t - 1)}</span> {note}
            </>
          ) : (
            ex.intro || 'Press the arrow, or use the arrow keys, to step through.'
          )}
        </Status>
        )}
        {showMoves && n > 0 && (
          <div className="pp-mlist">
            {rows.map((r) => (
              <div key={r.no} className="row">
                <span>{r.no}.</span>
                {r.w != null ? (
                  <button type="button" className={t === r.w + 1 ? 'on' : ''} onClick={() => go(r.w! + 1)}>
                    {ex.moves[r.w].san}
                  </button>
                ) : (
                  <span />
                )}
                {r.b != null ? (
                  <button type="button" className={t === r.b + 1 ? 'on' : ''} onClick={() => go(r.b! + 1)}>
                    {ex.moves[r.b].san}
                  </button>
                ) : (
                  <span />
                )}
              </div>
            ))}
          </div>
        )}
        {bottom}
      </div>
    </div>
  );
}
