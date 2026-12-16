/** The key of a line of text. Beginner lines live in lines.json; other levels bring their own. */
export type LineId = string;
/** Piece letters by square: capital letters are white. */
export type Position = Record<string, string>;

/** While Pip is saying `word`, these squares light up and their pieces hop. */
export interface Cue {
  word: string;
  squares: string[];
}

export type Scene = { /** Shows the piece to move and an arrow from the start (a solve step). Without it they appear after two wrong tries. */ hint?: boolean; /** The rest of the line, played out after the right move so the win can be seen (a solve step). */ line?: { from: string; to: string; fen: string }[]; cues?: Cue[]; /** Said when the answer was right, in place of the usual cheer. */ after?: LineId; /** Squares to light when a question is answered wrong. */ show?: string[]; /** Checkpoint: said when the answer was wrong. */ why?: LineId } & (
  | { kind: 'talk'; say: LineId; position: Position }
  /** The piece shows how it moves. */
  | { kind: 'watch'; say: LineId; piece: string; path: string[] }
  /** Tap three squares the piece can reach. */
  | { kind: 'tap'; say: LineId; piece: string; from: string; wrong: LineId }
  /** Tap the right squares. With `place`, a piece appears on each one. */
  | { kind: 'find'; say: LineId; position: Position; targets: string[]; need?: number; place?: string; wrong: LineId }
  /** Move the piece onto every star. */
  | { kind: 'stars'; say: LineId; position: Position; stars: string[]; move?: string }
  | { kind: 'capture'; say: LineId; position: Position; move?: string }
  /** Tap the one piece that can reach the star. */
  | { kind: 'quiz'; say: LineId; position: Position; star: string; answer: string }
  /** Play a real chess move that does what is asked. */
  | { kind: 'solve'; say: LineId; fen: string; goal: Goal; wrong: LineId }
  | { kind: 'choose'; say: LineId; fen: string; options: string[]; answer: number; wrong: LineId }
  /** A real position, with an optional line of moves played out one by one. */
  | { kind: 'replay'; say: LineId; fen: string; moves: { from: string; to: string; fen: string }[] }
  | { kind: 'done'; say: LineId; position: Position }
);

/** What the right move has to do. `{ to }` is an exact square, with `from` when two pieces could go there. */
export type Goal = 'run' | 'block' | 'take' | 'mate' | 'check' | 'castle' | 'enpassant' | 'promote' | { from?: string; to: string | string[] };

/** One picture and one sentence in the Notes tab. */
export interface Note {
  title: string;
  /** Which station's colour to use. */
  theme: string;
  say: LineId;
  position: Position;
  /** A full position, for the notes of levels 2 to 4. */
  fen?: string;
  /** Arrows start here and end on `to`, or on every square the piece can reach. */
  from?: string;
  to?: string[];
}

/** Everything one interactive topic needs. */
export interface Topic {
  stations: Station[];
  notes: Note[];
  exam: Scene[];
  pass: number;
  /** The first line of the Notes tab. */
  notesFirst: LineId;
  /** 1 beginner, 2 intermediate, 3 advanced, 4 FIDE. Picks the guide and the look. */
  level?: number;
  /** Text for lines that are not in lines.json, and for the generic cheers of this level. */
  texts?: Record<string, string>;
  /** The lines that have a recording. Missing means every line has one. */
  spoken?: string[];
  /** How the map says what to do. */
  hero: { title: string; text: string };
}

export interface Station {
  id: string;
  title: string;
  scenes: Scene[];
}

const FILES = 'abcdefgh';
const ALL = FILES.split('').flatMap((file) => [1, 2, 3, 4, 5, 6, 7, 8].map((rank) => file + rank));
const LIGHT = ALL.filter((square) => (FILES.indexOf(square[0]) + Number(square[1])) % 2 === 0);
const DARK = ALL.filter((square) => !LIGHT.includes(square));
const START: Position = Object.fromEntries(
  FILES.split('').flatMap((file, i) => [[file + '1', 'RNBQKBNR'[i]], [file + '2', 'P']])
);
const only = (pieces: string): Position =>
  Object.fromEntries(Object.entries(START).filter(([, piece]) => pieces.includes(piece)));
const VALUES: Position = { a4: 'P', c4: 'N', d4: 'B', f4: 'R', h4: 'Q' };
const CHECK_FEN = '4r1k1/8/8/8/8/2N5/8/4K3 w - - 0 1';

export const STATIONS: Station[] = [
  {
    id: 'board',
    title: 'Board and army',
    scenes: [
      { kind: 'talk', say: 'hello', cues: [{ word: 'chess board', squares: ['a1', 'h1', 'a8', 'h8'] }, { word: 'sixty', squares: ALL }], position: {} },
      { kind: 'find', say: 'light', cues: [{ word: 'light', squares: ['b1', 'd1', 'a2', 'c2'] }, { word: 'dark', squares: ['a1', 'c1', 'b2', 'd2'] }, { word: 'Tap', squares: [] }], position: {}, targets: LIGHT, need: 1, wrong: 'noSquare' },
      { kind: 'find', say: 'dark', position: {}, targets: DARK, need: 1, wrong: 'noSquare' },
      { kind: 'find', say: 'centre', position: {}, targets: ['d4', 'e4', 'd5', 'e5'], wrong: 'noSquare' },
      { kind: 'talk', say: 'army', cues: [{ word: 'army', squares: Object.keys(START) }], position: START },
      { kind: 'find', say: 'setRook', position: only('P'), targets: ['a1', 'h1'], place: 'R', wrong: 'noSquare' },
      { kind: 'find', say: 'setKnight', position: only('PR'), targets: ['b1', 'g1'], place: 'N', wrong: 'noSquare' },
      { kind: 'find', say: 'setBishop', position: only('PRN'), targets: ['c1', 'f1'], place: 'B', wrong: 'noSquare' },
      { kind: 'find', say: 'setQueen', position: only('PRNB'), targets: ['d1'], place: 'Q', wrong: 'noSquare' },
      { kind: 'find', say: 'setKing', position: only('PRNBQ'), targets: ['e1'], place: 'K', wrong: 'noSquare' },
      { kind: 'done', say: 'boardDone', position: START }
    ]
  },
  {
    id: 'long',
    title: 'Rook, bishop, queen',
    scenes: [
      { kind: 'watch', say: 'rookWatch', piece: 'R', path: ['d4', 'd7', 'd4', 'g4', 'd4', 'd2', 'd4', 'a4', 'd4'] },
      { kind: 'tap', say: 'rookTap', piece: 'R', from: 'd4', wrong: 'noRook' },
      { kind: 'stars', say: 'rookStars', position: { a1: 'R' }, stars: ['a6', 'f6', 'f2'] },
      { kind: 'watch', say: 'bishopWatch', piece: 'B', path: ['d4', 'g7', 'd4', 'a7', 'd4', 'f2', 'd4', 'b2', 'd4'] },
      { kind: 'tap', say: 'bishopTap', piece: 'B', from: 'd4', wrong: 'noBishop' },
      { kind: 'stars', say: 'bishopStars', position: { c1: 'B' }, stars: ['f4', 'd6', 'b4'] },
      { kind: 'watch', say: 'queenWatch', piece: 'Q', path: ['d4', 'd8', 'd4', 'h8', 'd4', 'a4', 'd4', 'g1', 'd4'] },
      { kind: 'stars', say: 'queenStars', position: { a1: 'Q' }, stars: ['a5', 'e5', 'h8'] },
      { kind: 'stars', say: 'block', position: { a1: 'R', a3: 'P' }, stars: ['a5'] },
      { kind: 'capture', say: 'capture', position: { d1: 'Q', d7: 'p', h5: 'p' } },
      { kind: 'quiz', say: 'quizBishop', position: { a1: 'R', c1: 'B' }, star: 'h6', answer: 'c1' },
      { kind: 'quiz', say: 'quizRook', position: { b2: 'R', f1: 'B' }, star: 'b7', answer: 'b2' },
      { kind: 'done', say: 'longDone', position: { b4: 'R', d4: 'Q', f4: 'B' } }
    ]
  },
  {
    id: 'short',
    title: 'King, knight, pawn',
    scenes: [
      { kind: 'watch', say: 'kingWatch', piece: 'K', path: ['d4', 'd5', 'd4', 'e5', 'd4', 'c3', 'd4', 'e4', 'd4'] },
      { kind: 'tap', say: 'kingTap', piece: 'K', from: 'd4', wrong: 'noKing' },
      { kind: 'stars', say: 'kingStars', position: { d2: 'K' }, stars: ['d3', 'e4', 'e5'] },
      { kind: 'watch', say: 'knightWatch', piece: 'N', path: ['d4', 'e6', 'd4', 'f3', 'd4', 'b5', 'd4', 'c2', 'd4'] },
      { kind: 'tap', say: 'knightTap', piece: 'N', from: 'd4', wrong: 'noKnight' },
      { kind: 'stars', say: 'knightStars', position: { b1: 'N' }, stars: ['c3', 'e4', 'f6'] },
      { kind: 'stars', say: 'knightJump', position: { b1: 'N', a2: 'P', b2: 'P', c2: 'P', d2: 'P' }, stars: ['c3'], move: 'N' },
      { kind: 'watch', say: 'pawnWatch', piece: 'P', path: ['e2', 'e4', 'e5', 'e6'] },
      { kind: 'stars', say: 'pawnStars', position: { e2: 'P' }, stars: ['e4', 'e5'], move: 'P' },
      { kind: 'capture', say: 'pawnCapture', position: { d4: 'P', e5: 'p', d6: 'p' }, move: 'P' },
      { kind: 'done', say: 'shortDone', position: { c4: 'K', d4: 'N', e4: 'P' } }
    ]
  },
  {
    id: 'names',
    title: 'Square names',
    scenes: [
      { kind: 'talk', say: 'names', cues: [{ word: 'letter', squares: FILES.split('').map((file) => file + '1') }, { word: 'number', squares: [1, 2, 3, 4, 5, 6, 7, 8].map((rank) => 'a' + rank) }, { word: 'Like', squares: ['e4'] }], position: {} },
      ...(['e4', 'a1', 'h8', 'c6', 'f3'] as const).map(
        (square): Scene => ({ kind: 'find', say: square, position: {}, targets: [square], wrong: 'noName' })
      ),
      { kind: 'done', say: 'namesDone', position: {} }
    ]
  },
  {
    id: 'values',
    title: 'Piece points',
    scenes: [
      { kind: 'talk', say: 'values', cues: [{ word: 'Pawn', squares: ['a4'] }, { word: 'Knight', squares: ['c4'] }, { word: 'Bishop', squares: ['d4'] }, { word: 'Rook', squares: ['f4'] }, { word: 'queen', squares: ['h4'] }], position: VALUES },
      { kind: 'find', say: 'most', position: VALUES, targets: ['h4'], wrong: 'noValue' },
      { kind: 'find', say: 'five', position: VALUES, targets: ['f4'], wrong: 'noValue' },
      { kind: 'find', say: 'three', position: VALUES, targets: ['c4', 'd4'], wrong: 'noValue' },
      { kind: 'solve', say: 'bigger', fen: '6k1/8/8/3q4/4p3/2N5/8/6K1 w - - 0 1', goal: { to: 'd5' }, wrong: 'noCapture' },
      { kind: 'solve', say: 'free', fen: '6k1/8/8/p7/1n2R2n/8/8/6K1 w - - 0 1', goal: { to: 'h4' }, wrong: 'noCapture' },
      { kind: 'done', say: 'valuesDone', position: VALUES }
    ]
  },
  {
    id: 'check',
    title: 'Check and checkmate',
    scenes: [
      { kind: 'talk', say: 'check', cues: [{ word: 'rook', squares: ['e8'] }, { word: 'king', squares: ['e1'] }], position: { e1: 'K', c3: 'N', e8: 'r', g8: 'k' } },
      { kind: 'solve', say: 'run', fen: CHECK_FEN, goal: 'run', wrong: 'noRun' },
      { kind: 'solve', say: 'block', fen: CHECK_FEN, goal: 'block', wrong: 'noBlock' },
      { kind: 'solve', say: 'take', fen: '4r1k1/8/8/1B6/8/8/8/4K3 w - - 0 1', goal: 'take', wrong: 'noTake' },
      { kind: 'solve', say: 'mate', fen: '6k1/5ppp/8/8/8/8/8/4R1K1 w - - 0 1', goal: 'mate', wrong: 'noMate' },
      { kind: 'solve', say: 'mate2', fen: '7k/8/6K1/8/8/8/1Q6/8 w - - 0 1', goal: 'mate', wrong: 'noMate' },
      { kind: 'choose', say: 'stale', cues: [{ word: 'king', squares: ['h8'] }], fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', options: ['Checkmate', 'Stalemate'], answer: 1, wrong: 'noStale' },
      { kind: 'done', say: 'checkDone', position: { e4: 'K', d4: 'Q' } }
    ]
  }
];

/** The checkpoint: one go at each question. New positions, so it tests the idea and not memory. */
export const EXAM: Scene[] = [
  { kind: 'find', say: 'qBishop', why: 'qBishopWhy', position: { c1: 'B', g5: 'p', g4: 'p' }, targets: ['g5'], wrong: 'examNo' },
  { kind: 'quiz', say: 'qJump', why: 'qJumpWhy', position: { a1: 'R', b1: 'N', c1: 'B', a2: 'P', b2: 'P', d2: 'P' }, star: 'c3', answer: 'b1' },
  { kind: 'find', say: 'qPawn', why: 'qPawnWhy', position: { e4: 'P', e5: 'p', d5: 'n', g5: 'r' }, targets: ['d5'], wrong: 'examNo' },
  { kind: 'find', say: 'qSum', why: 'qSumWhy', position: { b4: 'R', d4: 'N', f4: 'Q', h4: 'P' }, targets: ['b4', 'd4'], wrong: 'examNo' },
  { kind: 'solve', say: 'qWin', why: 'qWinWhy', fen: '7k/8/6r1/1p6/8/3B4/8/1K6 w - - 0 1', goal: { to: 'g6' }, wrong: 'examNo' },
  { kind: 'solve', say: 'qShield', why: 'qShieldWhy', fen: '4q1k1/8/8/8/8/R7/8/4K3 w - - 0 1', goal: 'block', wrong: 'examNo' },
  { kind: 'solve', say: 'qFinish', why: 'qFinishWhy', fen: '6k1/8/6K1/8/8/8/8/Q7 w - - 0 1', goal: 'mate', wrong: 'examNo' },
  { kind: 'choose', say: 'qWhich', why: 'qWhichWhy', fen: '6k1/8/8/8/8/8/8/K5R1 b - - 0 1', options: ['Check', 'Checkmate'], answer: 0, wrong: 'examNo' }
];
export const EXAM_PASS = 6;

const STRAIGHT = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const SLANT = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const JUMPS = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];

const squareAt = (file: number, rank: number) => (file >= 0 && file < 8 && rank >= 1 && rank <= 8 ? FILES[file] + rank : null);
/** Black pieces can be captured; our own block the way. */
const isBlack = (piece?: string) => !!piece && piece === piece.toLowerCase();

/** Squares a white piece can reach, ignoring check. */
export function reach(position: Position, from: string): string[] {
  const piece = position[from] ?? '';
  const file = FILES.indexOf(from[0]);
  const rank = Number(from[1]);
  const open = (square: string | null): square is string => !!square && (!position[square] || isBlack(position[square]));

  if (piece === 'N') return JUMPS.map(([f, r]) => squareAt(file + f, rank + r)).filter(open);
  if (piece === 'K') return [...STRAIGHT, ...SLANT].map(([f, r]) => squareAt(file + f, rank + r)).filter(open);

  const out: string[] = [];
  if (piece === 'P') {
    const one = squareAt(file, rank + 1);
    if (one && !position[one]) {
      out.push(one);
      const two = squareAt(file, rank + 2);
      if (rank === 2 && two && !position[two]) out.push(two);
    }
    for (const side of [-1, 1]) {
      const square = squareAt(file + side, rank + 1);
      if (square && isBlack(position[square])) out.push(square);
    }
    return out;
  }
  const ways = { R: STRAIGHT, B: SLANT, Q: [...STRAIGHT, ...SLANT] }[piece] ?? [];
  for (const [f, r] of ways) {
    for (let step = 1; step < 8; step++) {
      const square = squareAt(file + f * step, rank + r * step);
      if (!square) break;
      if (open(square)) out.push(square);
      if (position[square]) break;
    }
  }
  return out;
}

export function toFen(position: Position): string {
  return [8, 7, 6, 5, 4, 3, 2, 1]
    .map((rank) => FILES.split('').map((file) => position[file + rank] ?? '1').join('').replace(/1+/g, (run) => String(run.length)))
    .join('/') + ' w - - 0 1';
}
