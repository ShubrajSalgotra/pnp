import type { Note, Position, Scene, Station, Topic } from '../scenes';

const FILES = 'abcdefgh';
const START: Position = Object.fromEntries(
  FILES.split('').flatMap((file, i) => [[file + '1', 'RNBQKBNR'[i]], [file + '2', 'P'], [file + '7', 'p'], [file + '8', 'rnbqkbnr'[i]]])
);
const FIRST = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const E4_E5 = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2';
const ITALIAN = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';
const QUEEN_OUT = 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2';

const stations: Station[] = [
  {
    id: 'centre',
    title: 'Take the centre',
    scenes: [
      { kind: 'talk', say: 'opCentreTalk', cues: [{ word: 'middle', squares: ['d4', 'e4', 'd5', 'e5'] }], position: START },
      { kind: 'choose', say: 'opFirst', fen: FIRST, options: ['Centre pawn', 'Edge pawn'], answer: 0, wrong: 'opFirstWhy' },
      { kind: 'solve', say: 'opE4', fen: FIRST, goal: { to: ['e4', 'd4'] }, wrong: 'opNoE4' },
      { kind: 'solve', say: 'opSecond', fen: ITALIAN, goal: { to: 'd4' }, wrong: 'opNoD4' },
      { kind: 'done', say: 'opCentreDone', position: { d4: 'P', e4: 'P', f3: 'N', c3: 'N' } }
    ]
  },
  {
    id: 'develop',
    title: 'Pieces out',
    scenes: [
      { kind: 'talk', say: 'opDevTalk', cues: [{ word: 'knights', squares: ['b1', 'g1'] }, { word: 'bishops', squares: ['c1', 'f1'] }], position: START },
      { kind: 'solve', say: 'opKnight', fen: E4_E5, goal: { to: ['f3', 'c3'] }, wrong: 'opNoKnight' },
      { kind: 'solve', say: 'opBishop', fen: ITALIAN, goal: { to: 'c4' }, wrong: 'opNoBishop' },
      { kind: 'choose', say: 'opQueenQ', fen: E4_E5, options: ['Queen to h five', 'Knight to f three'], answer: 1, wrong: 'opQueenWhy' },
      { kind: 'done', say: 'opDevDone', position: { c3: 'N', f3: 'N', c4: 'B', f4: 'B' } }
    ]
  },
  {
    id: 'safe',
    title: 'Safe king',
    scenes: [
      { kind: 'talk', say: 'opKingTalk', cues: [{ word: 'castle', squares: ['e1', 'h1'] }], position: { e1: 'K', h1: 'R', f2: 'P', g2: 'P', h2: 'P', f3: 'N', c4: 'B' } },
      { kind: 'solve', say: 'opCastle', fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 6 5', goal: 'castle', wrong: 'opNoCastle' },
      { kind: 'find', say: 'opShield', position: { g1: 'K', f1: 'R', f2: 'P', g2: 'P', h2: 'P', f3: 'N' }, targets: ['f2', 'g2', 'h2'], wrong: 'opNoShield' },
      { kind: 'done', say: 'opKingDone', position: { g1: 'K', f1: 'R', f2: 'P', g2: 'P', h2: 'P' } }
    ]
  },
  {
    id: 'avoid',
    title: 'Opening traps',
    scenes: [
      { kind: 'talk', say: 'opAvoidTalk', cues: [{ word: 'queen', squares: ['d1'] }, { word: 'castle', squares: ['e1'] }], position: START },
      { kind: 'choose', say: 'opAvoid1', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2', options: ['Bring out a knight', 'Move the a pawn'], answer: 0, wrong: 'opAvoidWhy' },
      { kind: 'solve', say: 'opAvoid2', fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 1 2', goal: { to: ['c6', 'f6'] }, wrong: 'opNoKnight' },
      { kind: 'choose', say: 'opAvoid3', fen: QUEEN_OUT, options: ['Good idea', 'Bad idea'], answer: 1, wrong: 'opQueenWhy' },
      { kind: 'done', say: 'opAvoidDone', position: { d4: 'P', e4: 'P', f3: 'N', c4: 'B', g1: 'K', f1: 'R' } }
    ]
  }
];

const notes: Note[] = [
  { title: 'Take the centre', theme: 'centre', say: 'nOpCentre', position: { d4: 'P', e4: 'P' }, from: 'e4', to: ['d5', 'f5'] },
  { title: 'Pieces out', theme: 'develop', say: 'nOpDevelop', position: { c3: 'N', f3: 'N', c4: 'B', f4: 'B' } },
  { title: 'Knights first', theme: 'develop', say: 'nOpKnights', position: { g1: 'N' }, from: 'g1', to: ['f3', 'h3', 'e2'] },
  { title: 'Castle early', theme: 'safe', say: 'nOpCastle', position: { e1: 'K', h1: 'R', f2: 'P', g2: 'P', h2: 'P' }, from: 'e1', to: ['g1'] },
  { title: 'Queen waits', theme: 'avoid', say: 'nOpQueen', position: { h5: 'Q', f6: 'n' }, from: 'f6', to: ['h5'] },
  { title: 'Three rules', theme: 'centre', say: 'nOpRules', position: { e4: 'P', f3: 'N', g1: 'K', f1: 'R' } }
];

const exam: Scene[] = [
  { kind: 'solve', say: 'qOp1', why: 'qOp1Why', fen: FIRST, goal: { to: ['e4', 'd4'] }, wrong: 'examNo' },
  { kind: 'choose', say: 'qOp2', why: 'qOp2Why', fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1', options: ['Pawn to e five', 'Pawn to a five'], answer: 0, wrong: 'examNo' },
  { kind: 'solve', say: 'qOp3', why: 'qOp3Why', fen: 'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1', goal: { to: ['f6', 'c6'] }, wrong: 'examNo' },
  { kind: 'solve', say: 'qOp4', why: 'qOp4Why', fen: 'rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 6 5', goal: 'castle', wrong: 'examNo' },
  { kind: 'quiz', say: 'qOp5', why: 'qOp5Why', position: { g1: 'N', f1: 'B', a1: 'R' }, star: 'f3', answer: 'g1' },
  { kind: 'choose', say: 'qOp6', why: 'qOp6Why', fen: 'rnb1kbnr/pppp1ppp/8/4p3/4P2q/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', options: ['Good idea', 'Bad idea'], answer: 1, wrong: 'examNo' },
  { kind: 'find', say: 'qOp7', why: 'qOp7Why', position: { b1: 'K', c1: 'R', a2: 'P', b2: 'P', c2: 'P' }, targets: ['a2', 'b2', 'c2'], wrong: 'examNo' },
  { kind: 'solve', say: 'qOp8', why: 'qOp8Why', fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2', goal: { to: ['f3', 'c3'] }, wrong: 'examNo' }
];

export const OPENING: Topic = {
  stations,
  notes,
  exam,
  pass: 6,
  notesFirst: 'nOpCentre',
  hero: { title: 'Start the game well', text: 'Finish a world without skipping to win its star' }
};
