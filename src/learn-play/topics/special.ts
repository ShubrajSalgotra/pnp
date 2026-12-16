import type { Note, Scene, Station, Topic } from '../scenes';

const SHORT = '4k3/8/8/8/8/8/5PPP/R3K2R w KQ - 0 1';
const EP = '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 2';
const PROMO = '7k/4P3/8/8/8/8/8/K7 w - - 0 1';
const MESSY = 'rnbqkbnr/ppp1p1pp/8/3pPp2/8/8/PPPP1PPP/RNBQKBNR w KQkq f6 0 3';

const stations: Station[] = [
  {
    id: 'castle',
    title: 'Castling',
    scenes: [
      { kind: 'talk', say: 'spCastle', cues: [{ word: 'king', squares: ['e1'] }, { word: 'rook', squares: ['h1', 'a1'] }], position: { e1: 'K', a1: 'R', h1: 'R', f2: 'P', g2: 'P', h2: 'P' } },
      { kind: 'solve', say: 'spCastleShort', fen: SHORT, goal: { from: 'e1', to: 'g1' }, wrong: 'spNoCastle' },
      { kind: 'solve', say: 'spCastleLong', fen: SHORT, goal: { from: 'e1', to: 'c1' }, wrong: 'spNoCastle' },
      { kind: 'talk', say: 'spRules', cues: [{ word: 'moved before', squares: ['e1', 'h1'] }, { word: 'empty', squares: ['f1', 'g1'] }], position: { e1: 'K', h1: 'R', f2: 'P', g2: 'P', h2: 'P' } },
      { kind: 'choose', say: 'spBishopQ', show: ['c4', 'f1'], fen: '4k3/8/8/8/2b5/8/5PPP/R3K2R w KQ - 0 1', options: ['Yes', 'No'], answer: 1, wrong: 'spBishopWhy' },
      { kind: 'choose', say: 'spCheckQ', show: ['e8', 'e1'], fen: '4r1k1/8/8/8/8/8/5PPP/R3K2R w KQ - 0 1', options: ['Yes', 'No'], answer: 1, wrong: 'spCheckWhy' },
      { kind: 'done', say: 'spCastleDone', position: { g1: 'K', f1: 'R', f2: 'P', g2: 'P', h2: 'P' } }
    ]
  },
  {
    id: 'ep',
    title: 'En passant',
    scenes: [
      { kind: 'talk', say: 'spEpTalk', cues: [{ word: 'jumped', squares: ['d5'] }, { word: 'your pawn', squares: ['e5'] }], position: { e5: 'P', d5: 'p' } },
      { kind: 'find', say: 'spEpFind', position: { e5: 'P', d5: 'p' }, targets: ['d6'], wrong: 'spEpWrong' },
      { kind: 'solve', say: 'spEpSolve', fen: EP, goal: 'enpassant', wrong: 'spEpNo' },
      { kind: 'choose', say: 'spEpQ', show: ['d5', 'e5'], fen: '4k3/8/8/3pP3/8/8/8/4K3 w - - 0 2', options: ['Yes', 'No'], answer: 1, wrong: 'spEpWhy' },
      { kind: 'done', say: 'spEpDone', position: { d6: 'P' } }
    ]
  },
  {
    id: 'promo',
    title: 'Promotion',
    scenes: [
      { kind: 'talk', say: 'spPromoTalk', cues: [{ word: 'far end', squares: ['a8', 'b8', 'c8', 'd8', 'e8', 'f8', 'g8', 'h8'] }, { word: 'queen', squares: ['c7'] }], position: { c7: 'P' } },
      { kind: 'solve', say: 'spPromoSolve', fen: PROMO, goal: 'promote', wrong: 'spPromoNo' },
      { kind: 'solve', say: 'spPromoTake', fen: '3r3k/4P3/8/8/8/8/8/K7 w - - 0 1', goal: { to: 'd8' }, wrong: 'spPromoNo' },
      { kind: 'choose', say: 'spPromoQ', fen: PROMO, options: ['Queen', 'Knight'], answer: 0, wrong: 'spQueenWhy' },
      { kind: 'done', say: 'spPromoDone', position: { d4: 'Q' } }
    ]
  },
  {
    id: 'mix',
    title: 'Mix it up',
    scenes: [
      { kind: 'choose', say: 'spMix1', fen: MESSY, options: ['Castling', 'En passant', 'Promotion'], answer: 1, wrong: 'spMixNo' },
      { kind: 'solve', say: 'spMix2', fen: MESSY, goal: 'enpassant', wrong: 'spEpNo' },
      { kind: 'solve', say: 'spMix3', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', goal: 'castle', wrong: 'spNoCastle' },
      { kind: 'done', say: 'spMixDone', position: { c4: 'K', d4: 'Q', e4: 'R' } }
    ]
  }
];

const notes: Note[] = [
  { title: 'Castle short', theme: 'castle', say: 'nSpShort', position: { e1: 'K', h1: 'R', f2: 'P', g2: 'P', h2: 'P' }, from: 'e1', to: ['g1'] },
  { title: 'Castle long', theme: 'castle', say: 'nSpLong', position: { e1: 'K', a1: 'R', a2: 'P', b2: 'P', c2: 'P' }, from: 'e1', to: ['c1'] },
  { title: 'Castling rules', theme: 'castle', say: 'nSpRules', position: { e1: 'K', h1: 'R', c4: 'b' }, from: 'c4', to: ['f1'] },
  { title: 'En passant', theme: 'ep', say: 'nSpEp', position: { e5: 'P', d5: 'p' }, from: 'e5', to: ['d6'] },
  { title: 'Promotion', theme: 'promo', say: 'nSpPromo', position: { e7: 'P' }, from: 'e7', to: ['e8'] },
  { title: 'Pick the queen', theme: 'promo', say: 'nSpQueen', position: { e8: 'Q' } }
];

const exam: Scene[] = [
  { kind: 'choose', say: 'qSpC1', show: ['e1', 'h1'], why: 'qSpC1Why', fen: 'r3k2r/8/8/8/8/8/5PPP/R3K2R w KQkq - 0 1', options: ['Yes', 'No'], answer: 0, wrong: 'examNo' },
  { kind: 'solve', say: 'qSpC2', why: 'qSpC2Why', fen: 'r3k2r/8/8/8/8/8/5PPP/R3K2R w KQkq - 0 1', goal: { from: 'e1', to: 'c1' }, wrong: 'examNo' },
  { kind: 'choose', say: 'qSpC3', show: ['e1'], why: 'qSpC3Why', fen: '4k3/8/8/8/8/8/5PPP/R3K2R w - - 0 1', options: ['Yes', 'No'], answer: 1, wrong: 'examNo' },
  { kind: 'solve', say: 'qSpC4', why: 'qSpC4Why', fen: '4k3/8/8/2pP4/8/8/8/4K3 w - c6 0 2', goal: 'enpassant', wrong: 'examNo' },
  { kind: 'choose', say: 'qSpC5', show: ['c5', 'd5'], why: 'qSpC5Why', fen: '4k3/8/8/2pP4/8/8/8/4K3 w - - 0 2', options: ['Yes', 'No'], answer: 1, wrong: 'examNo' },
  { kind: 'solve', say: 'qSpC6', why: 'qSpC6Why', fen: '5k2/P7/8/8/8/8/8/6K1 w - - 0 1', goal: 'promote', wrong: 'examNo' },
  { kind: 'choose', say: 'qSpC7', why: 'qSpC7Why', fen: '8/4P1k1/8/8/8/8/8/K7 w - - 0 1', options: ['Queen', 'Rook', 'Knight'], answer: 0, wrong: 'examNo' },
  { kind: 'choose', say: 'qSpC8', show: ['d8', 'd1'], why: 'qSpC8Why', fen: '3r2k1/8/8/8/8/8/5PPP/R3K2R w KQ - 0 1', options: ['Yes', 'No'], answer: 1, wrong: 'examNo' }
];

export const SPECIAL: Topic = {
  stations,
  notes,
  exam,
  pass: 6,
  notesFirst: 'nSpShort',
  hero: { title: 'Secret moves', text: 'Finish a world without skipping to win its star' }
};
