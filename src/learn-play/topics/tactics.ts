import type { Note, Scene, Station, Topic } from '../scenes';

const PIN = '4k3/8/2n5/1B6/8/8/8/4K3';

const stations: Station[] = [
  {
    id: 'fork',
    title: 'The fork',
    scenes: [
      { kind: 'talk', say: 'tcForkTalk', cues: [{ word: 'two enemy', squares: ['a8', 'e8'] }, { word: 'one piece', squares: ['c7'] }], position: { c7: 'N', a8: 'r', e8: 'k' } },
      { kind: 'solve', say: 'tcFork1', fen: 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1', goal: { to: 'c7' }, wrong: 'tcNoFork' },
      { kind: 'solve', say: 'tcFork2', fen: '3q1r1k/8/8/6N1/8/8/8/6K1 w - - 0 1', goal: { to: 'e6' }, wrong: 'tcNoFork' },
      { kind: 'solve', say: 'tcFork3', fen: '4k3/8/8/2n1n3/8/8/3P4/4K3 w - - 0 1', goal: { to: 'd4' }, wrong: 'tcNoFork' },
      { kind: 'done', say: 'tcForkDone', position: { e6: 'N', d8: 'r', f8: 'r' } }
    ]
  },
  {
    id: 'pin',
    title: 'The pin',
    scenes: [
      { kind: 'talk', say: 'tcPinTalk', cues: [{ word: 'bishop', squares: ['b5'] }, { word: 'knight', squares: ['c6'] }, { word: 'king', squares: ['e8'] }], position: { b5: 'B', c6: 'n', e8: 'k' } },
      { kind: 'find', say: 'tcPinFind', position: { b5: 'B', c6: 'n', e8: 'k' }, targets: ['c6'], wrong: 'tcNoPin' },
      { kind: 'solve', say: 'tcPin1', fen: '4k3/8/2n5/8/8/8/4B3/4K3 w - - 0 1', goal: { to: 'b5' }, wrong: 'tcNoPin2' },
      { kind: 'solve', say: 'tcPin2', fen: '3qk3/8/5n2/8/8/8/8/2B1K3 w - - 0 1', goal: { to: 'g5' }, wrong: 'tcNoPin2' },
      { kind: 'choose', say: 'tcPinQ', show: ['c6', 'e8'], fen: `${PIN} b - - 0 1`, options: ['Yes', 'No'], answer: 1, wrong: 'tcPinWhy' },
      { kind: 'done', say: 'tcPinDone', position: { g5: 'B', f6: 'n', d8: 'q' } }
    ]
  },
  {
    id: 'skewer',
    title: 'The skewer',
    scenes: [
      { kind: 'talk', say: 'tcSkewTalk', cues: [{ word: 'big piece', squares: ['e5'] }, { word: 'behind', squares: ['e8'] }], position: { e1: 'R', e5: 'k', e8: 'r' } },
      { kind: 'solve', say: 'tcSkew1', fen: '4r3/8/8/4k3/8/8/8/R5K1 w - - 0 1', goal: { to: 'e1' }, wrong: 'tcNoSkew' },
      { kind: 'solve', say: 'tcSkew2', fen: '4r3/8/8/5k2/8/8/8/4R1K1 w - - 0 1', goal: { to: 'e8' }, wrong: 'tcNoTake' },
      { kind: 'choose', say: 'tcSkewQ1', fen: '4q3/8/8/4k3/8/8/8/4R1K1 b - - 0 1', options: ['Pin', 'Skewer'], answer: 1, wrong: 'tcPinOrSkew' },
      { kind: 'choose', say: 'tcSkewQ2', fen: `${PIN} w - - 0 1`, options: ['Pin', 'Skewer'], answer: 0, wrong: 'tcPinOrSkew' },
      { kind: 'done', say: 'tcSkewDone', position: { e1: 'R', e8: 'r' } }
    ]
  },
  {
    id: 'reveal',
    title: 'Hidden attack',
    scenes: [
      { kind: 'talk', say: 'tcRevTalk', cues: [{ word: 'knight', squares: ['e3'] }, { word: 'rook', squares: ['e1'] }, { word: 'king', squares: ['e8'] }], position: { e3: 'N', e1: 'R', e8: 'k' } },
      { kind: 'solve', say: 'tcRev1', fen: '4k3/8/8/8/8/4N3/8/4R1K1 w - - 0 1', goal: 'check', wrong: 'tcNoRev' },
      { kind: 'solve', say: 'tcRev2', fen: '4k3/2q5/8/8/8/4N3/8/4R1K1 w - - 0 1', goal: { to: 'd5' }, wrong: 'tcNoRev2' },
      { kind: 'done', say: 'tcRevDone', position: { d5: 'N', e1: 'R', c7: 'q', e8: 'k' } }
    ]
  }
];

const notes: Note[] = [
  { title: 'The fork', theme: 'fork', say: 'nTcFork', position: { c7: 'N', a8: 'r', e8: 'k' }, from: 'c7', to: ['a8', 'e8'] },
  { title: 'Pawn fork', theme: 'fork', say: 'nTcPawn', position: { d4: 'P', c5: 'n', e5: 'n' }, from: 'd4', to: ['c5', 'e5'] },
  { title: 'The pin', theme: 'pin', say: 'nTcPin', position: { b5: 'B', c6: 'n', e8: 'k' }, from: 'b5', to: ['c6'] },
  { title: 'The skewer', theme: 'skewer', say: 'nTcSkew', position: { e1: 'R', e5: 'q', e8: 'r' }, from: 'e1', to: ['e5'] },
  { title: 'Hidden attack', theme: 'reveal', say: 'nTcReveal', position: { e3: 'N', e1: 'R', e8: 'k' }, from: 'e1', to: ['e8'] },
  { title: 'Look first', theme: 'pin', say: 'nTcLook', position: { d1: 'R', d5: 'b', c6: 'p' }, from: 'c6', to: ['d5'] }
];

const exam: Scene[] = [
  { kind: 'solve', say: 'qTc1', why: 'qTc1Why', fen: '3r3k/8/8/6N1/8/8/8/6K1 w - - 0 1', goal: { to: 'f7' }, wrong: 'examNo' },
  { kind: 'find', say: 'qTc2', why: 'qTc2Why', position: { c6: 'N', e7: 'q', a7: 'r', g5: 'b', h7: 'p' }, targets: ['a7', 'e7'], wrong: 'examNo' },
  { kind: 'solve', say: 'qTc3', why: 'qTc3Why', fen: '4k3/8/4n3/8/8/8/8/K6R w - - 0 1', goal: { to: 'e1' }, wrong: 'examNo' },
  { kind: 'choose', say: 'qTc4', why: 'qTc4Why', fen: '4k3/8/8/4q3/8/8/8/4R1K1 w - - 0 1', options: ['Pin', 'Skewer'], answer: 0, wrong: 'examNo' },
  { kind: 'solve', say: 'qTc5', why: 'qTc5Why', fen: '7r/8/8/4k3/8/8/8/2B3K1 w - - 0 1', goal: { to: 'b2' }, wrong: 'examNo' },
  { kind: 'solve', say: 'qTc6', why: 'qTc6Why', fen: '4k3/8/8/8/8/8/4B3/4R1K1 w - - 0 1', goal: 'check', wrong: 'examNo' },
  { kind: 'choose', say: 'qTc7', show: ['c6', 'd5'], why: 'qTc7Why', fen: '4k3/8/2p5/3b4/8/8/8/3RK3 w - - 0 1', options: ['Yes', 'No'], answer: 1, wrong: 'examNo' },
  { kind: 'solve', say: 'qTc8', why: 'qTc8Why', fen: '4k3/8/8/1n1n4/8/8/2P5/4K3 w - - 0 1', goal: { to: 'c4' }, wrong: 'examNo' }
];

export const TACTICS: Topic = {
  stations,
  notes,
  exam,
  pass: 6,
  notesFirst: 'nTcFork',
  hero: { title: 'Tricks that win', text: 'Finish a world without skipping to win its star' }
};
