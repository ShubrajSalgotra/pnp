/** Board colour themes. Each one also tints the pieces so they sit well on its squares. */

export type BoardThemeId = string;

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
  /** Coins a player needs before the board unlocks. 0 = always available. */
  coins: number;
  group: BoardGroup;
}

export type BoardGroup = 'Kids' | 'Nature' | 'Classic' | 'Epic';

export const BOARD_GROUPS: BoardGroup[] = ['Kids', 'Nature', 'Classic', 'Epic'];

/** Coins that unlock the board builder. */
export const CUSTOM_BOARD_COINS = 1500;

const channel = (hex: string, at: number) => parseInt(hex.slice(at, at + 2), 16);

/** Mixes a colour toward black; 0 keeps it, 1 is black. */
const darken = (hex: string, amount: number) =>
  '#' +
  [1, 3, 5]
    .map((at) => Math.round(channel(hex, at) * (1 - amount)).toString(16).padStart(2, '0'))
    .join('');

const brightness = (hex: string) => (0.299 * channel(hex, 1) + 0.587 * channel(hex, 3) + 0.114 * channel(hex, 5)) / 255;

/** Everything a theme needs, worked out from its two square colours. */
export function buildBoardTheme(
  id: string,
  name: string,
  light: string,
  dark: string,
  coins: number,
  group: BoardGroup,
  frame?: string
): BoardTheme {
  return {
    id,
    name,
    light,
    dark,
    frame: frame || darken(dark, 0.58),
    whitePiece: '#ffffff',
    blackPiece: darken(dark, 0.82),
    ink: darken(dark, 0.68),
    labelOnDark: brightness(dark) < 0.62 ? '#ffffff' : darken(dark, 0.75),
    coins,
    group,
  };
}

/** The board a player draws for themselves. */
export function buildCustomBoard(light: string, dark: string, frame: string): BoardTheme {
  return buildBoardTheme('custom', 'My board', light, dark, CUSTOM_BOARD_COINS, 'Classic', frame);
}

/** A handful of ready-made colours; anything else, a player makes in the board maker. [id, name, light, dark, coins] */
const UNLOCKABLE: [string, string, string, string, number][] = [
  ['walnut', 'Walnut', '#f0dfc0', '#a97a55', 300],
  ['ocean', 'Ocean', '#e4ebf0', '#5f86a6', 400],
  ['bubblegum', 'Bubblegum', '#ffe4ef', '#ec7fa9', 500],
  ['mint', 'Mint', '#f6f8f1', '#9dc2a8', 600],
  ['sunset', 'Sunset', '#ffe9d6', '#e0675a', 700],
  ['lavender', 'Lavender', '#f1ecfb', '#8f7bc4', 800],
  ['graphite', 'Graphite', '#e7e5e0', '#807d77', 900],
  ['midnight', 'Midnight', '#cfd6e6', '#55618a', 1100],
  ['emerald', 'Emerald', '#def3e8', '#1f8f5f', 1300],
];

/** The board everyone starts with. */
export const DEFAULT_BOARD: BoardTheme = {
  id: 'forest',
  name: 'Forest',
  light: '#ecebdd',
  dark: '#3d7555',
  frame: '#143524',
  whitePiece: '#fffdf5',
  blackPiece: '#13241b',
  ink: '#1f3329',
  labelOnDark: '#ffffff',
  coins: 0,
  group: 'Classic',
};

export const BOARD_THEMES: BoardTheme[] = [
  DEFAULT_BOARD,
  ...UNLOCKABLE.map(([id, name, light, dark, coins]) => buildBoardTheme(id, name, light, dark, coins, 'Classic')),
];

/** Looks a theme up by id; an unknown id (or the player's own board) falls back to the default. */
export const findBoardTheme = (id: string | undefined, custom?: { light: string; dark: string; frame: string }) => {
  if (id === 'custom' && custom) return buildCustomBoard(custom.light, custom.dark, custom.frame);
  return BOARD_THEMES.find((theme) => theme.id === id) || DEFAULT_BOARD;
};
