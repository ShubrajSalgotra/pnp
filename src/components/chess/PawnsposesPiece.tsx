import React, { useId, useLayoutEffect, useRef, useState } from 'react';

/**
 * The Pawnsposes 2D piece sets: flat, single-colour shapes.
 * Every set shares one 100x100 box, so relative sizes live in the paths.
 * Colours can be themed with the --pnp-white, --pnp-black and --pnp-ink CSS variables.
 */

export type PieceKind = 'k' | 'q' | 'r' | 'b' | 'n' | 'p';
export type PieceCode = `${'w' | 'b'}${PieceKind}`;
export type PieceSetId = 'signature' | 'classic' | 'geometric';

/** A finish laid over any piece style: gloss, sticker outline, or a gradient fill. */
export type PieceEffect = 'none' | 'gloss' | 'sticker' | 'rainbow' | 'galaxy';

export const PIECE_NAMES: Record<PieceKind, string> = {
  k: 'King',
  q: 'Queen',
  r: 'Rook',
  b: 'Bishop',
  n: 'Knight',
  p: 'Pawn',
};

export const PIECE_SETS: { id: PieceSetId; name: string; note: string }[] = [
  { id: 'signature', name: 'Signature', note: 'Floating figure above a rounded base.' },
  { id: 'classic', name: 'Classic', note: 'Familiar soft shapes on a solid base.' },
  { id: 'geometric', name: 'Geometric', note: 'Straight lines and sharp corners.' },
];

const PALETTE = {
  w: {
    fill: 'var(--pnp-white, #fffdf5)',
    edge: 'var(--pnp-ink, #1f3329)',
    mark: 'var(--pnp-ink, #1f3329)',
  },
  b: {
    fill: 'var(--pnp-black, #13241b)',
    edge: 'var(--pnp-black, #13241b)',
    mark: 'var(--pnp-white, #fffdf5)',
  },
};

interface Shape {
  /** Filled silhouette; inherits fill and outline. */
  body: React.ReactNode;
  /** Contrast marks, drawn in `currentColor`. */
  mark?: React.ReactNode;
}

type ShapeSet = Record<PieceKind, Shape>;

const eye = (cx: number, cy: number) => <circle cx={cx} cy={cy} r="3.5" fill="currentColor" />;

const slit = (d: string) => (
  <path d={d} fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
);

const pearls = (points: number[][]) =>
  points.map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="5" />);

/** Signature: the gap above each base comes from the logo. */
const signature: ShapeSet = {
  p: {
    body: (
      <path d="M50 27a12.5 12.5 0 0 1 7.500 22.500C65 54 69 63 69 74H31c0-11 4-20 11.500-24.500A12.500 12.500 0 0 1 50 27Z" />
    ),
  },
  r: { body: <path d="M29 24h11v8h5.500v-8h9v8H60v-8h11v18l-7 7 3 25H33l3-25-7-7V24Z" /> },
  n: {
    body: (
      <path d="M32 74c0-13 9-18 15-27-6 3-9 8-16 8-6 0-10-5-8.500-11L38 22l2-12 11 8c16 2 25 16 25 33 0 9-3 16-4 23H32Z" />
    ),
    mark: eye(43, 31),
  },
  b: {
    body: (
      <path d="M50 13c12 10 20 22 20 34 0 8-4 13-9 16l4 11H35l4-11c-5-3-9-8-9-16 0-12 8-24 20-34Z" />
    ),
    mark: slit('M59 34 47 48'),
  },
  q: {
    body: (
      <>
        <path d="M24 34l14 13 12-23 12 23 14-13-8 40H32L24 34Z" />
        {pearls([
          [23, 25],
          [50, 15],
          [77, 25],
        ])}
      </>
    ),
  },
  k: {
    body: (
      <path d="M46 8h8v8h8v8h-8v12c6-6 22-5 22 11 0 8-6 12-10 16l2 11H32l2-11c-4-4-10-8-10-16 0-16 16-17 22-11V24h-8v-8h8V8Z" />
    ),
  },
};

/** Classic figures without their base, so the coin set can reuse them. */
const classic: ShapeSet = {
  p: {
    body: (
      <>
        <path d="M42 45h16c0 14 5 24 12 33H30c7-9 12-19 12-33Z" />
        <circle cx="50" cy="34" r="13" />
        <rect x="36" y="43" width="28" height="7" rx="3.5" />
      </>
    ),
  },
  r: { body: <path d="M29 22h10v7h6v-7h10v7h6v-7h10v18l-6 6 2 32H33l2-32-6-6V22Z" /> },
  n: {
    body: (
      <path d="M33 78c0-13 8-18 14-27-6 3-9 8-16 8-6 0-10-5-8.500-11L38 25l2-13 11 8c16 3 25 17 25 34 0 10-3 17-4 24H33Z" />
    ),
    mark: eye(43, 34),
  },
  b: {
    body: (
      <>
        <path d="M50 20c12 9 19 19 19 29 0 8-4 13-10 16l5 13H36l5-13c-6-3-10-8-10-16 0-10 7-20 19-29Z" />
        <circle cx="50" cy="15" r="5" />
      </>
    ),
    mark: slit('M59 38 47 51'),
  },
  q: {
    body: (
      <>
        <path d="M24 30l13 16 13-26 13 26 13-16-8 34 2 14H30l2-14-8-34Z" />
        {pearls([
          [24, 25],
          [50, 15],
          [76, 25],
        ])}
      </>
    ),
  },
  k: {
    body: (
      <path d="M46 8h8v8h8v8h-8v9c9-5 22-1 22 11 0 9-7 13-11 18l3 16H32l3-16c-4-5-11-9-11-18 0-12 13-16 22-11v-9h-8v-8h8V8Z" />
    ),
  },
};

const geometric: ShapeSet = {
  p: {
    body: (
      <>
        <path d="M40 53h20l9 27H31l9-27Z" />
        <circle cx="50" cy="40" r="15" />
      </>
    ),
  },
  r: { body: <path d="M28 23h12v10h4V23h12v10h4V23h12v24h-7v33H35V47h-7V23Z" /> },
  n: {
    body: <path d="M33 80V70l17-20-18 6-10-12 18-23 3-12 13 10 20 15v46H33Z" />,
    mark: eye(46, 31),
  },
  b: {
    body: <path d="M50 11l20 38-12 14 9 17H33l9-17-12-14 20-38Z" />,
    mark: slit('M57 33 46 47'),
  },
  q: { body: <path d="M21 22l16 21 13-31 13 31 16-21-10 58H31L21 22Z" /> },
  k: {
    body: <path d="M45 8h10v9h9v10h-9v9h19v21l-10 7 4 16H32l4-16-10-7V36h19v-9h-9V17h9V8Z" />,
  },
};

const FIGURES: Record<PieceSetId, ShapeSet> = {
  signature,
  classic,
  geometric,
};

/** Gradient fills, by effect and side. Drawn across the whole 100x100 box so a piece and its base blend. */
const GRADIENTS: Partial<Record<PieceEffect, Record<'w' | 'b', { stops: string[]; edge: string }>>> = {
  rainbow: {
    w: { stops: ['#ffc2d4', '#ffe9a8', '#c4f2d4', '#bcd9ff', '#dcc4ff'], edge: '#5a3a6e' },
    b: { stops: ['#e0457b', '#f0a020', '#2fbf71', '#3a86e0', '#8b4fd8'], edge: '#2a1442' },
  },
  galaxy: {
    w: { stops: ['#f4f8ff', '#bfcbff', '#e0bfff'], edge: '#3a2f7a' },
    b: { stops: ['#160f3c', '#4b2a99', '#b3379a'], edge: '#0b0722' },
  },
};

/** Little stars scattered over galaxy pieces. */
const STARS: [number, number, number][] = [[38, 38, 1.6], [60, 30, 1.2], [52, 52, 1.8], [42, 64, 1.2], [64, 58, 1.4]];

const BASES: Record<PieceSetId, React.ReactNode> = {
  signature: <rect x="24" y="80" width="52" height="11" rx="5.5" />,
  classic: <path d="M25 91v-7c0-4 3-6 7-6h36c4 0 7 2 7 6v7H25Z" />,
  geometric: <path d="M26 80h48v11H26z" />,
};

const OUTLINE = { strokeWidth: 3, strokeLinejoin: 'round' as const };

/** The measured box of each drawing, so a figure can be centred in its square once and reused. */
const FIT_CACHE = new Map<string, string>();

export const PawnsposesPiece: React.FC<{
  piece: PieceCode;
  set?: PieceSetId;
  className?: string;
  /** Centre the drawing in its square at one shared scale (pawns stay smaller than queens). */
  fit?: boolean;
  effect?: PieceEffect;
}> = ({ piece, set = 'signature', className, fit = false, effect = 'none' }) => {
  const uid = useId();
  const fitKey = `${set}-${piece}`;
  const drawingRef = useRef<SVGGElement>(null);
  const [fitBox, setFitBox] = useState<string | undefined>(fit ? FIT_CACHE.get(fitKey) : undefined);

  useLayoutEffect(() => {
    if (!fit || fitBox) return;
    const node = drawingRef.current;
    if (!node) return;
    try {
      const box = node.getBBox();
      if (box.width < 1 || box.height < 1) return;
      // One scale for every piece, so a pawn stays smaller than a queen; each is only centred.
      const side = 96;
      const x = box.x + box.width / 2 - side / 2;
      const y = box.y + box.height / 2 - side / 2;
      const value = `${x.toFixed(2)} ${y.toFixed(2)} ${side.toFixed(2)} ${side.toFixed(2)}`;
      FIT_CACHE.set(fitKey, value);
      setFitBox(value);
    } catch {
      // getBBox can fail on a hidden element; the plain box is fine then.
    }
  }, [fit, set, fitKey, fitBox]);

  const side = piece[0] as 'w' | 'b';
  const kind = piece[1] as PieceKind;
  const gradient = GRADIENTS[effect]?.[side];
  const palette = PALETTE[side];
  const fill = gradient ? `url(#${uid}-fill)` : palette.fill;
  const edge = gradient ? gradient.edge : effect === 'sticker' && side === 'b' ? 'var(--pnp-black, #13241b)' : palette.edge;
  const mark = side === 'b' || !gradient ? palette.mark : gradient.edge;
  const label = `${side === 'w' ? 'White' : 'Black'} ${PIECE_NAMES[kind]}`;
  const shape = (FIGURES[set] || FIGURES.signature)[kind];

  return (
    <svg className={className} viewBox={fitBox || '0 0 100 100'} role="img" aria-label={label}>
      <title>{label}</title>
      <defs>
        {gradient && (
          <linearGradient id={`${uid}-fill`} gradientUnits="userSpaceOnUse" x1="18" y1="10" x2="82" y2="92">
            {gradient.stops.map((color, index) => (
              <stop key={color} offset={`${(index / (gradient.stops.length - 1)) * 100}%`} stopColor={color} />
            ))}
          </linearGradient>
        )}
        {effect === 'gloss' && (
          <>
            <linearGradient id={`${uid}-shine`} gradientUnits="userSpaceOnUse" x1="25" y1="10" x2="75" y2="92">
              <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
              <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity="0.28" />
            </linearGradient>
          </>
        )}
      </defs>
      <g
        ref={drawingRef}
        style={{
          filter:
            effect === 'sticker'
              ? 'drop-shadow(2.5px 3.5px 0 rgba(0,0,0,0.38))'
              : effect === 'gloss'
                ? 'drop-shadow(0 3px 2px rgba(0,0,0,0.35))'
                : undefined,
        }}
      >
        {effect === 'sticker' && (
          <g style={{ fill: '#fff', stroke: '#fff' }} strokeWidth="10" strokeLinejoin="round">
            {shape.body}
            {BASES[set]}
          </g>
        )}
        <g style={{ fill, stroke: edge }} {...OUTLINE} strokeWidth={effect === 'sticker' ? 4 : OUTLINE.strokeWidth}>
          {shape.body}
          {BASES[set]}
        </g>
        {effect === 'gloss' && (
          <g style={{ fill: `url(#${uid}-shine)`, stroke: 'none' }}>
            {shape.body}
            {BASES[set]}
          </g>
        )}
        {effect === 'galaxy' && (
          <g style={{ fill: '#fff' }} opacity="0.85">
            {STARS.map(([cx, cy, r]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
            ))}
          </g>
        )}
        <g style={{ color: mark }}>{shape.mark}</g>
      </g>
    </svg>
  );
};
