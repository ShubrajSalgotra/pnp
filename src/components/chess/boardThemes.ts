/** 2D board colour themes. Each one also tints the pieces so they sit well on its squares. */

export type BoardThemeId = 'forest' | 'walnut' | 'ocean' | 'graphite' | 'mint';

export interface BoardTheme {
  id: BoardThemeId;
  name: string;
  light: string;
  dark: string;
  frame: string;
  whitePiece: string;
  blackPiece: string;
  /** Outline of white pieces and the marks drawn on them. */
  ink: string;
  /** Coordinate colour on dark squares. */
  labelOnDark: string;
}

export const BOARD_THEMES: BoardTheme[] = [
  {
    id: 'forest',
    name: 'Forest',
    light: '#ecebdd',
    dark: '#3d7555',
    frame: '#143524',
    whitePiece: '#fffdf5',
    blackPiece: '#13241b',
    ink: '#1f3329',
    labelOnDark: '#ffffff',
  },
  {
    id: 'walnut',
    name: 'Walnut',
    light: '#f0dfc0',
    dark: '#a97a55',
    frame: '#4a2f1f',
    whitePiece: '#fffaf0',
    blackPiece: '#2b1a10',
    ink: '#3b2516',
    labelOnDark: '#ffffff',
  },
  {
    id: 'ocean',
    name: 'Ocean',
    light: '#e4ebf0',
    dark: '#5f86a6',
    frame: '#1d3448',
    whitePiece: '#ffffff',
    blackPiece: '#14222f',
    ink: '#1d3040',
    labelOnDark: '#ffffff',
  },
  {
    id: 'graphite',
    name: 'Graphite',
    light: '#e7e5e0',
    dark: '#807d77',
    frame: '#262522',
    whitePiece: '#ffffff',
    blackPiece: '#1c1b19',
    ink: '#262522',
    labelOnDark: '#ffffff',
  },
  {
    id: 'mint',
    name: 'Mint',
    light: '#f6f8f1',
    dark: '#9dc2a8',
    frame: '#2f5d45',
    whitePiece: '#ffffff',
    blackPiece: '#1b3a2a',
    ink: '#234534',
    labelOnDark: '#16301f',
  },
];
