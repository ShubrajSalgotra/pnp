'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactElement } from 'react';
import type { Color, Dests, Square } from '../types';
import { FILES } from '../lib/chess';
import { PawnsposesPiece, type PieceCode } from '../../components/chess/PawnsposesPiece';

export type MarkKind = 'hint' | 'pick' | 'ok' | 'bad';

export interface Arrow {
  from: Square;
  to: Square;
  color?: string;
}

export interface BoardProps {
  fen: string;
  orientation?: Color;
  /** Highlights the last move and lets the moved piece slide. */
  lastMove?: [Square, Square] | null;
  arrows?: Arrow[];
  marks?: Record<Square, MarkKind>;
  /** Legal moves. When set (and not locked) the user can move pieces. */
  dests?: Dests | null;
  locked?: boolean;
  onMove?: (from: Square, to: Square) => void;
  /** Called for every square tap (used by "find the square" exercises). */
  onSquareClick?: (sq: Square) => void;
  /** Change `n` to make a wrong move slide out and back. */
  bounce?: { from: Square; to: Square; n: number } | null;
  className?: string;
  ariaLabel?: string;
  /** Pieces on these squares hop, to draw the eye. */
  hop?: Square[];
  /** Arrows stay on the board when it is tapped (they are for teaching, not for drawing over). */
  keepArrows?: boolean;
}

interface Piece {
  id: number;
  sq: Square;
  code: string;
}

let nextId = 1;

/** FEN letter (K, n, …) to the Pawnsposes piece code (wk, bn, …). */
const pieceCode = (c: string) => `${c === c.toUpperCase() ? 'w' : 'b'}${c.toLowerCase()}` as PieceCode;

function parseFen(fen: string): { sq: Square; code: string }[] {
  const out: { sq: Square; code: string }[] = [];
  fen
    .split(' ')[0]
    .split('/')
    .forEach((row, i) => {
      let f = 0;
      for (const ch of row) {
        if (/\d/.test(ch)) {
          f += +ch;
          continue;
        }
        out.push({ sq: FILES[f] + (8 - i), code: ch });
        f++;
      }
    });
  return out;
}

/** Keep piece ids stable between positions so moved pieces animate instead of popping. */
function reconcile(prev: Piece[], fen: string, last: [Square, Square] | null | undefined): Piece[] {
  const next = parseFen(fen);
  const free = new Map(prev.map((p) => [p.id, p]));
  const out: (Piece | null)[] = next.map(() => null);
  const take = (i: number, p: Piece) => {
    out[i] = { id: p.id, sq: next[i].sq, code: next[i].code };
    free.delete(p.id);
  };
  // 1. unchanged squares
  next.forEach((n, i) => {
    const p = Array.from(free.values()).find((x) => x.sq === n.sq && x.code === n.code);
    if (p) take(i, p);
  });
  if (last) {
    const [a, b] = last;
    // 2. the moved piece (also covers promotion)
    const i = next.findIndex((n, k) => !out[k] && n.sq === b);
    const mover = Array.from(free.values()).find((x) => x.sq === a);
    if (i >= 0 && mover) take(i, mover);
    // 3. the rook in castling
    if (mover && mover.code.toLowerCase() === 'k' && Math.abs(FILES.indexOf(a[0]) - FILES.indexOf(b[0])) === 2) {
      const kingside = FILES.indexOf(b[0]) > FILES.indexOf(a[0]);
      const rank = a[1];
      const from = (kingside ? 'h' : 'a') + rank;
      const to = (kingside ? 'f' : 'd') + rank;
      const ri = next.findIndex((n, k) => !out[k] && n.sq === to);
      const rook = Array.from(free.values()).find((x) => x.sq === from);
      if (ri >= 0 && rook) take(ri, rook);
    }
  }
  // 4. everything else is new
  return out.map((p, i) => p || { id: nextId++, sq: next[i].sq, code: next[i].code });
}

export function Board({
  fen,
  orientation = 'w',
  lastMove,
  arrows,
  marks,
  dests,
  locked,
  onMove,
  onSquareClick,
  bounce,
  className,
  ariaLabel,
  hop,
  keepArrows,
}: BoardProps) {
  const flip = orientation === 'b';
  const prevRef = useRef<Piece[]>([]);
  const pieces = useMemo(() => {
    const p = reconcile(prevRef.current, fen, lastMove);
    prevRef.current = p;
    return p;
  }, [fen, lastMove]);

  const [sel, setSel] = useState<Square | null>(null);
  const [override, setOverride] = useState<{ sq: Square; to: Square } | null>(null);
  const [shaking, setShaking] = useState<Square | null>(null);
  // Arrows the player draws with the right mouse button, and a switch that hides every arrow after a tap.
  const [drawn, setDrawn] = useState<Arrow[]>([]);
  const [hidden, setHidden] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const dragFrom = useRef<Square | null>(null);
  const arrowKey = (arrows || []).map((a) => a.from + a.to).join();
  useEffect(() => setDrawn([]), [fen]);
  useEffect(() => setHidden(false), [fen, arrowKey]);

  useEffect(() => setSel(null), [fen, dests]);

  useEffect(() => {
    if (!bounce) return;
    setOverride({ sq: bounce.from, to: bounce.to });
    const t1 = setTimeout(() => {
      setOverride(null);
      setShaking(bounce.from);
    }, 300);
    const t2 = setTimeout(() => setShaking(null), 800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // only re-run when a new bounce is requested
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bounce?.n]);

  const xy = (q: Square): [number, number] => {
    const f = FILES.indexOf(q[0]);
    const r = +q[1];
    return flip ? [7 - f, r - 1] : [f, 8 - r];
  };
  const sqAt = (x: number, y: number): Square => FILES[flip ? 7 - x : x] + (flip ? y + 1 : 8 - y);

  const occupied = useMemo(() => new Set(pieces.map((p) => p.sq)), [pieces]);
  const interactive = !!dests && !locked && !!onMove;
  const targets = sel && dests ? dests[sel] || [] : [];

  // Drag and drop: press a movable piece, move a little, and it follows the pointer.
  const [drag, setDrag] = useState<{ from: Square; code: string; x: number; y: number; size: number } | null>(null);
  const dragRef = useRef(drag);
  dragRef.current = drag;
  const pressRef = useRef<{ sq: Square; x: number; y: number } | null>(null);
  const live = useRef({ pieces, dests, onMove, sqAt });
  live.current = { pieces, dests, onMove, sqAt };

  useEffect(() => {
    const squareAt = (cx: number, cy: number): Square | null => {
      const box = rootRef.current?.getBoundingClientRect();
      if (!box) return null;
      const x = Math.floor(((cx - box.left) / box.width) * 8);
      const y = Math.floor(((cy - box.top) / box.height) * 8);
      return x < 0 || x > 7 || y < 0 || y > 7 ? null : live.current.sqAt(x, y);
    };
    const move = (e: PointerEvent) => {
      const press = pressRef.current;
      if (!press) return;
      if (!dragRef.current && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 8) return;
      const piece = live.current.pieces.find((p) => p.sq === press.sq);
      const box = rootRef.current?.getBoundingClientRect();
      if (!piece || !box) return;
      if (!dragRef.current) setSel(press.sq);
      setDrag({ from: press.sq, code: piece.code, x: e.clientX, y: e.clientY, size: (box.width / 8) * 1.15 });
    };
    const end = (e: PointerEvent) => {
      const press = pressRef.current;
      pressRef.current = null;
      const current = dragRef.current;
      if (!press) return;
      setDrag(null);
      if (!current) return;
      const target = squareAt(e.clientX, e.clientY);
      if (target && target !== current.from && live.current.dests?.[current.from]?.includes(target)) {
        live.current.onMove?.(current.from, target);
      } else if (target && target !== current.from) {
        // A square the piece cannot go to: it stays where it was, and the board gives a short shake.
        try {
          navigator.vibrate?.(55);
        } catch {
          /* not supported */
        }
        const board = rootRef.current;
        if (board && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
          board.classList.remove('fx-nudge');
          void board.offsetWidth;
          board.classList.add('fx-nudge');
          window.setTimeout(() => board.classList.remove('fx-nudge'), 400);
        }
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
    };
  }, []);

  const press = (q: Square, e: React.PointerEvent) => {
    if (e.button !== 0 || !interactive || !dests?.[q]) return;
    pressRef.current = { sq: q, x: e.clientX, y: e.clientY };
  };

  const squareAt = (e: React.PointerEvent): Square | null => {
    const box = rootRef.current?.getBoundingClientRect();
    if (!box) return null;
    const x = Math.floor(((e.clientX - box.left) / box.width) * 8);
    const y = Math.floor(((e.clientY - box.top) / box.height) * 8);
    return x < 0 || x > 7 || y < 0 || y > 7 ? null : sqAt(x, y);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button === 2) {
      dragFrom.current = squareAt(e);
      return;
    }
    // A left click or a touch removes the arrows.
    if (keepArrows) return;
    setDrawn((d) => (d.length ? [] : d));
    setHidden(true);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (e.button !== 2) return;
    const from = dragFrom.current;
    const to = squareAt(e);
    dragFrom.current = null;
    if (!from || !to || from === to) return;
    setHidden(false);
    setDrawn((d) =>
      d.some((a) => a.from === from && a.to === to)
        ? d.filter((a) => !(a.from === from && a.to === to))
        : [...d, { from, to, color: '#d9822b' }],
    );
  };

  function click(q: Square) {
    onSquareClick?.(q);
    if (!interactive || !dests) return;
    if (sel && targets.includes(q)) {
      const from = sel;
      setSel(null);
      onMove?.(from, q);
      return;
    }
    setSel(dests[q] ? q : null);
  }

  const squares: ReactElement[] = [];
  for (let y = 0; y < 8; y++)
    for (let x = 0; x < 8; x++) {
      const q = sqAt(x, y);
      const cls = ['ppb-sq', (x + y) % 2 ? 'd' : 'l'];
      if (lastMove && (lastMove[0] === q || lastMove[1] === q)) cls.push('hl');
      if (sel === q) cls.push('sel');
      if (targets.includes(q)) cls.push(occupied.has(q) ? 'capt' : 'dot');
      const m = marks?.[q];
      if (m) cls.push(m);
      squares.push(
        <div
          key={q}
          className={cls.join(' ')}
          data-sq={q}
          onClick={() => click(q)}
          onPointerDown={(e) => press(q, e)}
          role={interactive || onSquareClick ? 'button' : undefined}
          aria-label={interactive || onSquareClick ? q : undefined}
        >
          {y === 7 && <b className="cf">{q[0]}</b>}
          {x === 0 && <b className="cr">{q[1]}</b>}
        </div>,
      );
    }

  return (
    <div
      ref={rootRef}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onContextMenu={(e) => e.preventDefault()}
      className={'ppb' + (interactive ? ' play' : '') + (onSquareClick ? ' pick' : '') + (className ? ' ' + className : '')}
      role="img"
      aria-label={ariaLabel || 'Chess board'}
    >
      <div className="ppb-sqs">{squares}</div>
      <svg className="ppb-arw" viewBox="0 0 8 8" aria-hidden="true">
        {(hidden ? drawn : [...(arrows || []), ...drawn]).map((a, k) => (
          <ArrowShape key={k + a.from + a.to} a={a} xy={xy} />
        ))}
      </svg>
      <div className="ppb-pcs" aria-hidden="true">
        {pieces.map((p) => {
          const at = override && override.sq === p.sq ? override.to : p.sq;
          const [x, y] = xy(at);
          return (
            <div
              key={p.id}
              className={'ppb-pc' + (shaking === p.sq ? ' shake' : '') + (drag?.from === p.sq ? ' drag-src' : '') + (hop?.includes(p.sq) ? ' hop' : '')}
              style={{ transform: `translate(${x * 100}%, ${y * 100}%)` }}
            >
              <PawnsposesPiece piece={pieceCode(p.code)} fit />
            </div>
          );
        })}
      </div>
      {drag && (
        <div className="ppb-ghost" style={{ left: drag.x, top: drag.y, width: drag.size, height: drag.size }}>
          <PawnsposesPiece piece={pieceCode(drag.code)} fit />
        </div>
      )}
    </div>
  );
}

function ArrowShape({ a, xy }: { a: Arrow; xy: (q: Square) => [number, number] }) {
  const [x1, y1] = xy(a.from);
  const [x2, y2] = xy(a.to);
  const sx = x1 + 0.5,
    sy = y1 + 0.5,
    ex = x2 + 0.5,
    ey = y2 + 0.5;
  const dx = ex - sx,
    dy = ey - sy,
    L = Math.hypot(dx, dy) || 1;
  const ux = dx / L,
    uy = dy / L;
  const tx = ex - ux * 0.12,
    ty = ey - uy * 0.12;
  const bx = tx - ux * 0.42,
    by = ty - uy * 0.42;
  const px = -uy * 0.26,
    py = ux * 0.26;
  const col = a.color || '#E7AC20';
  return (
    <g opacity={0.9}>
      <line x1={sx} y1={sy} x2={bx + ux * 0.05} y2={by + uy * 0.05} stroke={col} strokeWidth={0.17} />
      <polygon points={`${tx},${ty} ${bx + px},${by + py} ${bx - px},${by - py}`} fill={col} />
    </g>
  );
}
