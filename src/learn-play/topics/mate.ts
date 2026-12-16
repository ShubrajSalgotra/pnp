import type { Note, Scene, Station, Topic } from '../scenes';

const BACK_ROW = '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1';
const PAWNS = { g8: 'k', f7: 'p', g7: 'p', h7: 'p' };

const stations: Station[] = [
  {
    id: 'mate',
    title: 'What is mate?',
    scenes: [
      { kind: 'talk', say: 'cmWhat', cues: [{ word: 'in check', squares: ['g8'] }, { word: 'cannot run', squares: ['f8', 'h8', 'f7', 'g7', 'h7'] }, { word: 'rook', squares: ['e8'] }], position: { ...PAWNS, e8: 'R', g1: 'K' } },
      { kind: 'choose', say: 'cmIsMate1', fen: 'R5k1/5ppp/8/8/8/8/8/6K1 b - - 0 1', options: ['Check', 'Checkmate'], answer: 1, wrong: 'cmLook' },
      { kind: 'choose', say: 'cmIsMate2', fen: 'R5k1/5p1p/6p1/8/8/8/8/6K1 b - - 0 1', options: ['Check', 'Checkmate'], answer: 0, wrong: 'cmLook' },
      { kind: 'solve', say: 'cmMate1', fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', goal: 'mate', wrong: 'cmNoMate' },
      { kind: 'solve', say: 'cmMate2', fen: '6k1/5ppp/8/8/8/8/8/3Q2K1 w - - 0 1', goal: 'mate', wrong: 'cmNoMate' },
      { kind: 'done', say: 'cmMateDone', position: { e8: 'R', g8: 'k', f7: 'p', g7: 'p', h7: 'p' } }
    ]
  },
  {
    id: 'back',
    title: 'Back row mate',
    scenes: [
      { kind: 'talk', say: 'cmBackTalk', cues: [{ word: 'own pawns', squares: ['f7', 'g7', 'h7'] }, { word: 'back row', squares: ['a8', 'b8', 'c8', 'd8', 'e8', 'f8'] }], position: { ...PAWNS, d1: 'R', g1: 'K' } },
      { kind: 'find', say: 'cmBackFind', position: { ...PAWNS, d1: 'R', g1: 'K' }, targets: ['f7', 'g7', 'h7'], wrong: 'cmNoPawn' },
      { kind: 'solve', say: 'cmBackMate', fen: BACK_ROW, goal: 'mate', wrong: 'cmNoMate' },
      { kind: 'solve', say: 'cmAir', fen: BACK_ROW, goal: { to: ['f3', 'g3', 'h3'] }, wrong: 'cmNoAir' },
      { kind: 'done', say: 'cmBackDone', position: { g1: 'K', f2: 'P', g2: 'P', h3: 'P', d8: 'R' } }
    ]
  },
  {
    id: 'helper',
    title: 'King helps',
    scenes: [
      { kind: 'talk', say: 'cmHelpTalk', cues: [{ word: 'close by', squares: ['b6'] }, { word: 'escape squares', squares: ['a7', 'b7', 'b8'] }], position: { a8: 'k', b6: 'K', g1: 'Q' } },
      { kind: 'solve', say: 'cmHelp1', fen: 'k7/8/1K6/8/8/8/8/6Q1 w - - 0 1', goal: 'mate', wrong: 'cmNoMate' },
      { kind: 'solve', say: 'cmHelp2', fen: '7k/8/6K1/8/8/8/8/R7 w - - 0 1', goal: 'mate', wrong: 'cmNoMate' },
      { kind: 'done', say: 'cmHelpDone', position: { g6: 'K', g8: 'Q', h8: 'k' } }
    ]
  },
  {
    id: 'stale',
    title: 'Stalemate',
    scenes: [
      { kind: 'talk', say: 'cmStaleTalk', cues: [{ word: 'not in check', squares: ['a8'] }, { word: 'cannot move', squares: ['a7', 'b7', 'b8'] }], position: { a8: 'k', c7: 'Q', b6: 'K' } },
      { kind: 'choose', say: 'cmStaleQ1', fen: 'k7/2Q5/1K6/8/8/8/8/8 b - - 0 1', options: ['Checkmate', 'Stalemate'], answer: 1, wrong: 'cmStaleNo' },
      { kind: 'choose', say: 'cmStaleQ2', fen: '7k/6Q1/6K1/8/8/8/8/8 b - - 0 1', options: ['Checkmate', 'Stalemate'], answer: 0, wrong: 'cmStaleNo' },
      { kind: 'solve', say: 'cmTrap', fen: 'k7/8/1K6/8/8/8/2Q5/8 w - - 0 1', goal: 'mate', wrong: 'cmTrapNo' },
      { kind: 'done', say: 'cmStaleDone', position: { b6: 'K', c8: 'Q', a8: 'k' } }
    ]
  }
];

const notes: Note[] = [
  { title: 'Checkmate', theme: 'mate', say: 'nCmMate', position: { ...PAWNS, e8: 'R', g1: 'K' }, from: 'e8', to: ['g8'] },
  { title: 'Three questions', theme: 'mate', say: 'nCmThree', position: { g8: 'k', f7: 'p', e1: 'R', g1: 'K' } },
  { title: 'Back row mate', theme: 'back', say: 'nCmBack', position: { ...PAWNS, d8: 'R' }, from: 'd8', to: ['g8'] },
  { title: 'Give air', theme: 'back', say: 'nCmAir', position: { g1: 'K', f2: 'P', g2: 'P', h3: 'P' }, from: 'h2', to: ['h3'] },
  { title: 'King and queen', theme: 'helper', say: 'nCmQueen', position: { a8: 'k', b6: 'K', g8: 'Q' }, from: 'g8', to: ['a8'] },
  { title: 'King and rook', theme: 'helper', say: 'nCmRook', position: { h8: 'k', g6: 'K', a8: 'R' }, from: 'a8', to: ['h8'] },
  { title: 'Stalemate', theme: 'stale', say: 'nCmStale', position: { a8: 'k', c7: 'Q', b6: 'K' } }
];

const exam: Scene[] = [
  { kind: 'choose', say: 'qCm1', why: 'qCm1Why', fen: '5R1k/6pp/8/8/8/8/8/6K1 b - - 0 1', options: ['Check', 'Checkmate'], answer: 1, wrong: 'examNo' },
  { kind: 'choose', say: 'qCm2', why: 'qCm2Why', fen: '5R1k/7p/6p1/8/8/8/8/6K1 b - - 0 1', options: ['Check', 'Checkmate'], answer: 0, wrong: 'examNo' },
  { kind: 'solve', say: 'qCm3', why: 'qCm3Why', fen: '7k/5ppp/8/8/8/8/8/2R3K1 w - - 0 1', goal: 'mate', wrong: 'examNo' },
  { kind: 'solve', say: 'qCm4', why: 'qCm4Why', fen: 'k7/8/1K6/8/8/8/8/7R w - - 0 1', goal: 'mate', wrong: 'examNo' },
  { kind: 'solve', say: 'qCm5', why: 'qCm5Why', fen: '7k/8/5K2/8/8/8/6Q1/8 w - - 0 1', goal: 'mate', wrong: 'examNo' },
  { kind: 'choose', say: 'qCm6', why: 'qCm6Why', fen: '7k/5K2/6Q1/8/8/8/8/8 b - - 0 1', options: ['Checkmate', 'Stalemate'], answer: 1, wrong: 'examNo' },
  { kind: 'solve', say: 'qCm7', why: 'qCm7Why', fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 b - - 0 1', goal: { to: ['f6', 'g6', 'h6'] }, wrong: 'examNo' },
  { kind: 'solve', say: 'qCm8', why: 'qCm8Why', fen: '6k1/8/8/8/8/8/4q3/4K3 w - - 0 1', goal: 'take', wrong: 'examNo' }
];

export const MATE: Topic = {
  stations,
  notes,
  exam,
  pass: 6,
  notesFirst: 'nCmMate',
  hero: { title: 'Finish the game', text: 'Finish a world without skipping to win its star' }
};
