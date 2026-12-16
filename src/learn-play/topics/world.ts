import { EXAM, EXAM_PASS, Note, STATIONS, Topic } from '../scenes';

const NOTES: Note[] = [
  { title: 'The board', theme: 'board', say: 'nBoard', position: {} },
  { title: 'Rook · 5', theme: 'long', say: 'nRook', position: { d4: 'R' }, from: 'd4', to: ['d8', 'd1', 'a4', 'h4'] },
  { title: 'Bishop · 3', theme: 'long', say: 'nBishop', position: { d4: 'B' }, from: 'd4', to: ['h8', 'a7', 'g1', 'a1'] },
  { title: 'Queen · 9', theme: 'long', say: 'nQueen', position: { d4: 'Q' }, from: 'd4', to: ['d8', 'd1', 'a4', 'h4', 'h8', 'a7', 'g1', 'a1'] },
  { title: 'King', theme: 'short', say: 'nKing', position: { d4: 'K' }, from: 'd4' },
  { title: 'Knight · 3', theme: 'short', say: 'nKnight', position: { d4: 'N' }, from: 'd4' },
  { title: 'Pawn · 1', theme: 'short', say: 'nPawn', position: { d2: 'P' }, from: 'd2', to: ['d4'] },
  { title: 'Check', theme: 'check', say: 'nCheck', position: { e1: 'K', c3: 'N', e8: 'r' }, from: 'e8', to: ['e1'] }
];

export const WORLD: Topic = {
  stations: STATIONS,
  notes: NOTES,
  exam: EXAM,
  pass: EXAM_PASS,
  notesFirst: 'nBoard',
  hero: { title: 'Your chess adventure', text: 'Finish a world without skipping to win its star' }
};
