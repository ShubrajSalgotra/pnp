import { PawnsposesPiece } from '../chess/PawnsposesPiece';

/**
 * Pictures for the four dashboard cards, drawn on a 240 x 140 canvas in white and gold
 * so they sit on any card colour. They show the idea, so a child can pick one by sight.
 */
const GOLD = '#ffd662';
const GREEN = '#7be0a1';
const RED = '#ff8a7a';

const Piece = ({ code, x, y, size = 54 }: { code: 'wk' | 'wn' | 'wp' | 'bk' | 'bn' | 'bb' | 'wb' | 'wq' | 'wr'; x: number; y: number; size?: number }) => (
  <svg x={x} y={y} width={size} height={size}>
    <PawnsposesPiece piece={code} />
  </svg>
);

const stroke = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const ART = {
  /** Puzzles for your rating: hit the bullseye */
  rating: () => (
    <>
      <circle cx="146" cy="72" r="54" fill="#fff" opacity=".95" />
      <circle cx="146" cy="72" r="40" fill="var(--c-from)" />
      <circle cx="146" cy="72" r="27" fill="#fff" />
      <circle cx="146" cy="72" r="14" fill={GOLD} />
      <path d="M216 22L150 68" stroke="#fff" strokeWidth="5" {...stroke} />
      <path d="M216 22l-1 16m1-16l-16 1" stroke={GOLD} strokeWidth="5" {...stroke} />
      <Piece code="wn" x={14} y={58} size={64} />
    </>
  ),
  /** Fix your blunders: a wrong move turns into a right one */
  blunders: () => (
    <>
      <rect x="22" y="34" width="72" height="72" rx="10" fill={RED} opacity=".95" />
      <rect x="146" y="34" width="72" height="72" rx="10" fill={GREEN} opacity=".95" />
      <Piece code="wb" x={31} y={43} size={54} />
      <Piece code="wb" x={155} y={43} size={54} />
      <path d="M32 44l52 52M84 44L32 96" stroke="#fff" strokeWidth="7" {...stroke} opacity=".9" />
      <path d="M106 70h28m-10-11l11 11-11 11" stroke="#fff" strokeWidth="6" {...stroke} />
      <path d="M170 98l14 12 28-32" stroke="#fff" strokeWidth="8" {...stroke} />
    </>
  ),
  /** Learning path: climb from pawn to king */
  learn: () => (
    <>
      <path d="M12 128h216" stroke="#fff" strokeWidth="5" {...stroke} opacity=".7" />
      <rect x="22" y="98" width="62" height="30" rx="6" fill="#fff" />
      <rect x="88" y="76" width="62" height="52" rx="6" fill="#fff" opacity=".92" />
      <rect x="154" y="52" width="62" height="76" rx="6" fill="#fff" opacity=".85" />
      <Piece code="wp" x={26} y={44} size={54} />
      <Piece code="wn" x={92} y={20} size={56} />
      <Piece code="wk" x={158} y={-4} size={58} />
      <path d="M52 40l-4-12M120 18l-4-12" stroke={GOLD} strokeWidth="5" {...stroke} />
      <path d="M200 28l7-7M207 28l-7-7" stroke={GOLD} strokeWidth="4" {...stroke} />
    </>
  ),
  /** Opponent prep: study your rival with a magnifying glass */
  opponent: () => (
    <>
      <Piece code="wn" x={14} y={52} size={62} />
      <path d="M78 96h28m-10-11l11 11-11 11" stroke={GOLD} strokeWidth="5" {...stroke} />
      <circle cx="162" cy="60" r="42" fill="#fff" opacity=".95" />
      <svg x={136} y={34} width="52" height="52">
        <PawnsposesPiece piece="bk" />
      </svg>
      <circle cx="162" cy="60" r="44" fill="none" stroke={GOLD} strokeWidth="8" />
      <path d="M194 92l26 28" stroke={GOLD} strokeWidth="13" {...stroke} />
    </>
  )
};

export type DashArtName = keyof typeof ART;

export function DashArt({ name }: { name: DashArtName }) {
  return (
    <svg className="h-full w-full" viewBox="0 0 240 140" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {ART[name]()}
    </svg>
  );
}
