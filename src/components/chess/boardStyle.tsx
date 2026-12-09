import React, { useCallback, useMemo } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { BOARD_THEMES, type BoardThemeId } from './boardThemes';
import { PawnsposesPiece, type PieceSetId } from './PawnsposesPiece';

/** The board look a player picks once on the dashboard and sees on every board. */
export interface BoardPrefs {
  boardTheme: BoardThemeId;
  pieceSet: PieceSetId;
}

const DEFAULT: BoardPrefs = { boardTheme: 'forest', pieceSet: 'signature' };
const KEY = 'pnp_board_prefs';

const readLocal = (): Partial<BoardPrefs> => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
};

/** Current board choice and a setter that saves it to the account (and this browser). */
export function useBoardPrefs() {
  const { currentUser, updatePreferences } = useAuth();
  const saved = currentUser?.preferences;
  const prefs: BoardPrefs = {
    ...DEFAULT,
    ...readLocal(),
    ...(saved?.boardTheme ? { boardTheme: saved.boardTheme } : {}),
    ...(saved?.pieceSet ? { pieceSet: saved.pieceSet } : {})
  };

  const setPrefs = useCallback(
    (patch: Partial<BoardPrefs>) => {
      localStorage.setItem(KEY, JSON.stringify({ ...readLocal(), ...patch }));
      if (currentUser) void updatePreferences(patch);
    },
    [currentUser, updatePreferences]
  );

  return { prefs, setPrefs };
}

/** The frame around every board takes this share of the board's width on each side. */
export const BOARD_FRAME_INSET = 0.013;

const CODES = ['wK', 'wQ', 'wR', 'wB', 'wN', 'wP', 'bK', 'bQ', 'bR', 'bB', 'bN', 'bP'];

/**
 * Options to spread into react-chessboard's `options`, so every board uses the chosen
 * square colours and Pawnsposes pieces.
 */
export function useBoardStyle() {
  const { prefs } = useBoardPrefs();
  const { boardTheme, pieceSet } = prefs;

  return useMemo(() => {
    const theme = BOARD_THEMES.find((t) => t.id === boardTheme) || BOARD_THEMES[0];
    const vars = {
      '--pnp-white': theme.whitePiece,
      '--pnp-black': theme.blackPiece,
      '--pnp-ink': theme.ink,
      width: '100%',
      height: '100%',
      display: 'grid',
      placeItems: 'center'
    } as React.CSSProperties;

    const pieces = Object.fromEntries(
      CODES.map((code) => [
        code,
        () => (
          <div style={vars}>
            <PawnsposesPiece
              piece={`${code[0]}${code[1].toLowerCase()}` as `${'w' | 'b'}${'k' | 'q' | 'r' | 'b' | 'n' | 'p'}`}
              set={pieceSet}
              fit
              className="h-full w-full max-w-none"
            />
          </div>
        )
      ])
    );

    return {
      lightColor: theme.light,
      darkColor: theme.dark,
      frame: theme.frame,
      options: {
        pieces,
        lightSquareStyle: { backgroundColor: theme.light },
        darkSquareStyle: { backgroundColor: theme.dark },
        lightSquareNotationStyle: { color: theme.ink, fontWeight: 700, fontSize: '0.72rem' },
        darkSquareNotationStyle: { color: theme.labelOnDark, fontWeight: 700, fontSize: '0.72rem' }
      }
    };
  }, [boardTheme, pieceSet]);
}
