import type { ReactNode } from 'react';
import { PawnsposesPiece, type PieceCode } from '../../components/chess/PawnsposesPiece';

/**
 * One drawing per topic, on a 200 x 120 canvas. Most are a small 5 x 5 board that shows the idea:
 * pieces, highlighted squares and arrows. Squares are [column, row] counted from the top left.
 */
const SIZE = 21;
const LEFT = 47.5;
const TOP = 7.5;
const GOLD = '#ffd662';
const RED = '#ff7a6b';

type Sq = [number, number];

const centre = ([c, r]: Sq) => [LEFT + c * SIZE + SIZE / 2, TOP + r * SIZE + SIZE / 2];

function Piece({ code, at, size = SIZE + 2 }: { code: PieceCode; at: Sq; size?: number }) {
  const [x, y] = centre(at);
  return (
    <svg x={x - size / 2} y={y - size / 2} width={size} height={size}>
      <PawnsposesPiece piece={code} />
    </svg>
  );
}

const Mark = ({ at, color = GOLD }: { at: Sq; color?: string }) => (
  <rect x={LEFT + at[0] * SIZE} y={TOP + at[1] * SIZE} width={SIZE} height={SIZE} fill={color} />
);

function Arrow({ from, to, color = GOLD }: { from: Sq; to: Sq; color?: string }) {
  const [x1, y1] = centre(from);
  const [x2, y2] = centre(to);
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const tip = [x2 - Math.cos(angle) * 5, y2 - Math.sin(angle) * 5];
  const base = [tip[0] - Math.cos(angle) * 9, tip[1] - Math.sin(angle) * 9];
  const side = [-Math.sin(angle) * 6, Math.cos(angle) * 6];
  return (
    <g stroke={color} fill={color}>
      <line x1={x1} y1={y1} x2={base[0]} y2={base[1]} strokeWidth="4" strokeLinecap="round" />
      <path d={`M${tip}L${base[0] + side[0]},${base[1] + side[1]}L${base[0] - side[0]},${base[1] - side[1]}Z`} stroke="none" />
    </g>
  );
}

const Board = ({ children, marks }: { children: ReactNode; marks?: ReactNode }) => (
  <>
    {Array.from({ length: 25 }, (_, i) => (
      <rect
        key={i}
        x={LEFT + (i % 5) * SIZE}
        y={TOP + Math.floor(i / 5) * SIZE}
        width={SIZE}
        height={SIZE}
        fill="#fff"
        opacity={i % 2 ? 0.62 : 0.94}
      />
    ))}
    {marks}
    {children}
  </>
);

const line = { stroke: '#fff', strokeWidth: 5, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const ART: Record<string, () => ReactNode> = {
  // The world of chess: the whole army
  l1m1: () => (
    <>
      {(['wr', 'wn', 'wk', 'wq', 'wb', 'wp'] as PieceCode[]).map((code, i) => (
        <svg key={code} x={14 + i * 29} y={i % 2 ? 34 : 48} width="36" height="36">
          <PawnsposesPiece piece={code} />
        </svg>
      ))}
    </>
  ),
  // Special moves: castling
  l1m2: () => (
    <Board marks={<><Mark at={[2, 4]} /><Mark at={[1, 4]} /></>}>
      <Arrow from={[0, 3]} to={[2, 3]} />
      <Piece code="wk" at={[2, 4]} />
      <Piece code="wr" at={[1, 4]} />
      <Piece code="bk" at={[3, 0]} />
    </Board>
  ),
  // The art of checkmate
  l1m3: () => (
    <Board marks={<Mark at={[4, 0]} color={RED} />}>
      <Piece code="bk" at={[4, 0]} />
      <Piece code="wq" at={[3, 1]} />
      <Piece code="wk" at={[2, 2]} />
    </Board>
  ),
  // Intro to tactics: a knight fork
  l1m4: () => (
    <Board>
      <Arrow from={[2, 3]} to={[1, 1]} />
      <Arrow from={[2, 3]} to={[4, 2]} />
      <Piece code="wn" at={[2, 3]} />
      <Piece code="bk" at={[1, 1]} />
      <Piece code="br" at={[4, 2]} />
    </Board>
  ),
  // Opening principles: take the centre, develop
  l1m5: () => (
    <Board marks={<><Mark at={[2, 2]} /><Mark at={[3, 2]} /></>}>
      <Arrow from={[1, 4]} to={[0, 2]} />
      <Piece code="wp" at={[2, 2]} />
      <Piece code="wp" at={[3, 2]} />
      <Piece code="wn" at={[1, 4]} />
      <Piece code="wb" at={[4, 4]} />
    </Board>
  ),
  // Advanced tactics: remove the defender
  l2m1: () => (
    <Board marks={<Mark at={[2, 1]} color={RED} />}>
      <Arrow from={[0, 3]} to={[2, 1]} />
      <Piece code="wb" at={[0, 3]} />
      <Piece code="bn" at={[2, 1]} />
      <Piece code="bq" at={[3, 3]} />
      <Piece code="wr" at={[3, 4]} />
    </Board>
  ),
  // Positional chess: a pawn chain
  l2m2: () => (
    <Board marks={<><Mark at={[1, 3]} /><Mark at={[2, 2]} /><Mark at={[3, 1]} /></>}>
      <Piece code="wp" at={[0, 4]} />
      <Piece code="wp" at={[1, 3]} />
      <Piece code="wp" at={[2, 2]} />
      <Piece code="wp" at={[3, 1]} />
      <Piece code="bp" at={[2, 1]} />
      <Piece code="bp" at={[3, 0]} />
    </Board>
  ),
  // Essential endgames: opposition
  l2m3: () => (
    <Board marks={<Mark at={[2, 0]} />}>
      <Piece code="bk" at={[2, 1]} />
      <Piece code="wk" at={[2, 3]} />
      <Piece code="wp" at={[3, 3]} />
      <Arrow from={[3, 2]} to={[3, 0]} />
    </Board>
  ),
  // Opening foundations: the main plans
  l2m4: () => (
    <Board>
      <Arrow from={[2, 4]} to={[2, 2]} />
      <Arrow from={[4, 4]} to={[1, 1]} />
      <Piece code="wp" at={[2, 4]} />
      <Piece code="wb" at={[4, 4]} />
      <Piece code="bn" at={[1, 1]} />
      <Piece code="bp" at={[2, 1]} />
    </Board>
  ),
  // Calculation technique: the tree of moves
  l2m5: () => (
    <>
      <path d="M100 22L58 62M100 22L142 62M58 62L36 98M58 62L80 98M142 62L120 98M142 62L164 98" {...line} strokeWidth={4} />
      {[[100, 22], [58, 62], [142, 62]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="12" fill="#fff" />
      ))}
      {[36, 80, 120, 164].map((x) => (
        <circle key={x} cx={x} cy="98" r="10" fill={x === 120 ? GOLD : '#fff'} />
      ))}
    </>
  ),
  // Deep strategy: two weaknesses
  l3m1: () => (
    <Board marks={<><Mark at={[0, 1]} color={RED} /><Mark at={[4, 1]} color={RED} /></>}>
      <Piece code="bp" at={[0, 1]} />
      <Piece code="bp" at={[4, 1]} />
      <Arrow from={[2, 3]} to={[0, 1]} />
      <Arrow from={[2, 3]} to={[4, 1]} />
      <Piece code="wq" at={[2, 3]} />
    </Board>
  ),
  // Advanced dynamics: a sacrifice with initiative
  l3m2: () => (
    <>
      <path d="M112 8L66 66h30l-12 46 52-62h-32z" fill={GOLD} stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <svg x="24" y="52" width="52" height="52"><PawnsposesPiece piece="wb" /></svg>
      <svg x="134" y="26" width="52" height="52"><PawnsposesPiece piece="bk" /></svg>
    </>
  ),
  // Endgame mastery: rook cuts off the king
  l3m3: () => (
    <Board marks={<>{[0, 1, 2, 3, 4].map((c) => <Mark key={c} at={[c, 2]} />)}</>}>
      <Piece code="wr" at={[0, 2]} />
      <Piece code="bk" at={[3, 0]} />
      <Piece code="wk" at={[2, 4]} />
      <Piece code="wp" at={[1, 4]} />
    </Board>
  ),
  // Pro repertoire: an opening book
  l3m4: () => (
    <>
      <path d="M100 30C82 18 56 18 36 26v70c20-8 46-8 64 4 18-12 44-12 64-4V26c-20-8-46-8-64 4z" fill="#fff" />
      <path d="M100 30v70" stroke="var(--lv-from)" strokeWidth="3" />
      <path d="M50 44h36M50 56h36M50 68h26M114 44h36M114 56h36M114 68h26" stroke="var(--lv-from)" strokeWidth="4" strokeLinecap="round" />
      <path d="M134 22h14v34l-7-7-7 7z" fill={GOLD} />
    </>
  ),
  // Pro opening prep: engine evaluation on a screen
  l4m1: () => (
    <>
      <rect x="38" y="16" width="124" height="78" rx="8" fill="#fff" />
      <path d="M22 100h156l-8 10H30z" fill="#fff" />
      {[[56, 22], [76, 36], [96, 30], [116, 48]].map(([x, h]) => (
        <rect key={x} x={x} y={82 - h} width="12" height={h} rx="2" fill="var(--lv-from)" />
      ))}
      <path d="M58 52L82 40l20 6 34-22" stroke={GOLD} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Elite-level play: the winner's cup
  l4m2: () => (
    <>
      <path d="M70 18h60v28c0 20-13 34-30 34S70 66 70 46z" fill={GOLD} stroke="#fff" strokeWidth="4" />
      <path d="M70 28H52c0 18 8 28 22 30M130 28h18c0 18-8 28-22 30" {...line} />
      <path d="M100 80v16M76 106h48l-6-11H82z" {...line} fill="#fff" />
      <path d="M100 30l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff" />
    </>
  ),
  // Tournament psychology: the chess clock
  l4m3: () => (
    <>
      <rect x="28" y="30" width="144" height="74" rx="12" fill="#fff" />
      <rect x="48" y="18" width="30" height="12" rx="4" fill={GOLD} />
      <rect x="122" y="22" width="30" height="8" rx="4" fill="#fff" />
      {[66, 134].map((x) => (
        <g key={x}>
          <circle cx={x} cy="68" r="26" fill="none" stroke="var(--lv-from)" strokeWidth="5" />
          <path d={x === 66 ? 'M66 68V50M66 68l12 8' : 'M134 68V52M134 68l-14 4'} stroke="var(--lv-from)" strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
    </>
  ),
  // Deep self-analysis: looking closely at your own game
  l4m4: () => (
    <>
      <circle cx="88" cy="55" r="38" fill="#fff" />
      <svg x="62" y="27" width="52" height="52"><PawnsposesPiece piece="wn" /></svg>
      <circle cx="88" cy="55" r="40" fill="none" stroke={GOLD} strokeWidth="8" />
      <path d="M118 84l30 24" stroke={GOLD} strokeWidth="13" strokeLinecap="round" />
    </>
  ),
};

export function TopicArt({ id }: { id: string }) {
  const draw = ART[id] || ART.l1m1;
  return (
    <svg className="pp-topic-svg" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {draw()}
    </svg>
  );
}
