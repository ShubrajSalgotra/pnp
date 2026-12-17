import type { PieceEffect, PieceSetId } from './PawnsposesPiece';

/** Extras a player buys with coins on top of any board colours: piece colours, shapes and finishes. */

export interface PiecePalette {
  id: string;
  name: string;
  coins: number;
  /** null keeps the colours that belong to the board. */
  white: string | null;
  black: string | null;
  ink: string | null;
}

export const PIECE_PALETTES: PiecePalette[] = [
  { id: 'board', name: 'Match board', coins: 0, white: null, black: null, ink: null },
  { id: 'wooden', name: 'Wooden', coins: 700, white: '#f0d39c', black: '#6b4423', ink: '#3a2412' },
  { id: 'ivory', name: 'Ivory & Ebony', coins: 1000, white: '#fff8e7', black: '#2b2118', ink: '#1b140e' },
  { id: 'candy', name: 'Candy', coins: 1300, white: '#ffe3f0', black: '#c2417f', ink: '#7a1f4d' },
  { id: 'iceFire', name: 'Ice & Fire', coins: 1700, white: '#d9f2ff', black: '#e8552e', ink: '#7a2410' },
  { id: 'goldSilver', name: 'Gold & Silver', coins: 2200, white: '#f6d56a', black: '#aab3c0', ink: '#5b4710' },
  { id: 'neon', name: 'Neon', coins: 2800, white: '#eafff5', black: '#0fbf8f', ink: '#06503d' },
];

export const PIECE_SET_COINS: Record<PieceSetId, number> = { signature: 0, classic: 800, geometric: 1400 };

export interface PieceFinish {
  id: PieceEffect;
  name: string;
  note: string;
  coins: number;
}

/** Finishes that work on every piece style and every piece colour. */
export const PIECE_EFFECTS: PieceFinish[] = [
  { id: 'none', name: 'Plain', note: 'Flat colours.', coins: 0 },
  { id: 'gloss', name: 'Glossy 3D', note: 'Shiny pieces with a soft shadow.', coins: 900 },
  { id: 'sticker', name: 'Sticker', note: 'Thick white outline, like a cartoon sticker.', coins: 1300 },
  { id: 'rainbow', name: 'Rainbow', note: 'Pieces filled with rainbow colours.', coins: 1800 },
  { id: 'galaxy', name: 'Galaxy', note: 'Deep space colours with tiny stars.', coins: 2400 },
];

export const findEffect = (id?: string) => PIECE_EFFECTS.find((item) => item.id === id) || PIECE_EFFECTS[0];
export const findPalette = (id?: string) => PIECE_PALETTES.find((item) => item.id === id) || PIECE_PALETTES[0];

/** Share of the board's width the frame takes on each side. */
export const FRAME_INSET = 0.013;

export interface FrameLook {
  id: string;
  name: string;
  coins: number;
}

export const FRAME_STYLES: FrameLook[] = [
  { id: 'plain', name: 'Plain', coins: 0 },
  { id: 'wood', name: 'Wooden', coins: 1000 },
  { id: 'gold', name: 'Golden', coins: 1800 },
];

/** CSS background of the frame: the board's own colour, or a wood or gold finish. */
export function frameBackground(id: string | undefined, plain: string): string {
  if (id === 'wood') {
    return 'repeating-linear-gradient(92deg, rgba(50,24,6,0.22) 0 2px, transparent 2px 9px), linear-gradient(135deg, #b9814a, #8a5628 50%, #a8713b)';
  }
  if (id === 'gold') return 'linear-gradient(135deg, #f8e08a, #c9962a 45%, #f3d36b 70%, #a9781c)';
  return plain;
}

export interface Bundle {
  id: string;
  name: string;
  note: string;
  coins: number;
  /** Everything it sets, so one tap changes the whole board. */
  patch: {
    boardTheme: string;
    piecePalette?: string;
    pieceEffect?: PieceEffect;
    frameStyle?: string;
  };
}

/** Whole looks in one tap, cheaper than buying each part. */
export const BUNDLES: Bundle[] = [
  {
    id: 'pawnsposes',
    name: 'Pawnsposes',
    note: 'The classic green board you start with.',
    coins: 0,
    patch: { boardTheme: 'forest', piecePalette: 'board', pieceEffect: 'none', frameStyle: 'plain' },
  },
  {
    id: 'woodset',
    name: 'Wooden board',
    note: 'Wood squares, wooden pieces and a wooden frame.',
    coins: 1800,
    patch: { boardTheme: 'walnut', piecePalette: 'wooden', frameStyle: 'wood', pieceEffect: 'none' },
  },
  {
    id: 'candyset',
    name: 'Candy land',
    note: 'Pink squares, candy pieces and a glossy shine.',
    coins: 2400,
    patch: { boardTheme: 'bubblegum', piecePalette: 'candy', pieceEffect: 'gloss', frameStyle: 'plain' },
  },
  {
    id: 'nightset',
    name: 'Galaxy night',
    note: 'Midnight squares, galaxy pieces, golden frame.',
    coins: 3200,
    patch: { boardTheme: 'midnight', piecePalette: 'board', pieceEffect: 'galaxy', frameStyle: 'gold' },
  },
];
