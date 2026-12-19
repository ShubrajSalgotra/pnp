import React, { useCallback, useEffect, useMemo } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { findBoardTheme, type BoardThemeId } from './boardThemes';
import { FRAME_INSET, findPalette, frameBackground } from './boardDesigns';
import { PawnsposesPiece, PIECE_SETS, type PieceEffect, type PieceSetId } from './PawnsposesPiece';

/** The board look a player picks once on the dashboard and sees on every board. */
export interface BoardPrefs {
  boardTheme: BoardThemeId;
  pieceSet: PieceSetId;
  piecePalette?: string;
  soundPack?: string;
  moveEffect?: string;
  frameStyle?: string;
  pieceEffect?: PieceEffect;
  customBoard?: { light: string; dark: string; frame: string };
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
    ...(saved?.pieceSet ? { pieceSet: saved.pieceSet as PieceSetId } : {}),
    ...(saved?.pieceEffect ? { pieceEffect: saved.pieceEffect as PieceEffect } : {}),
    ...(saved?.frameStyle ? { frameStyle: saved.frameStyle } : {}),
    ...(saved?.soundPack ? { soundPack: saved.soundPack } : {}),
    ...(saved?.moveEffect ? { moveEffect: saved.moveEffect } : {}),
    ...(saved?.piecePalette ? { piecePalette: saved.piecePalette } : {}),
    ...(saved?.customBoard ? { customBoard: saved.customBoard } : {})
  };

  // A style that no longer exists falls back to the signature pieces.
  if (!PIECE_SETS.some((item) => item.id === prefs.pieceSet)) prefs.pieceSet = 'signature';

  // The sound hook reads this browser's copy, so keep it in line with the account's choice.
  const sound = saved?.soundPack || '';
  const effect = saved?.moveEffect || '';
  useEffect(() => {
    if (!sound && !effect) return;
    localStorage.setItem(KEY, JSON.stringify({ ...readLocal(), ...(sound ? { soundPack: sound } : {}), ...(effect ? { moveEffect: effect } : {}) }));
  }, [sound, effect]);

  const setPrefs = useCallback(
    (patch: Partial<BoardPrefs>) => {
      localStorage.setItem(KEY, JSON.stringify({ ...readLocal(), ...patch }));
      if (currentUser) void updatePreferences(patch);
    },
    [currentUser, updatePreferences]
  );

  return { prefs, setPrefs };
}


const CODES = ['wK', 'wQ', 'wR', 'wB', 'wN', 'wP', 'bK', 'bQ', 'bR', 'bB', 'bN', 'bP'];

/**
 * Options to spread into react-chessboard's `options`, so every board uses the chosen
 * square colours and Pawnsposes pieces.
 */
export function useBoardStyle() {
  const { prefs } = useBoardPrefs();
  const { boardTheme, pieceSet, customBoard, piecePalette, pieceEffect, frameStyle } = prefs;

  return useMemo(() => {
    const theme = findBoardTheme(boardTheme, customBoard);
    const palette = findPalette(piecePalette);
    const vars = {
      '--pnp-white': palette.white || theme.whitePiece,
      '--pnp-black': palette.black || theme.blackPiece,
      '--pnp-ink': palette.ink || theme.ink,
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
              effect={pieceEffect}
              className="h-full w-full max-w-none"
            />
          </div>
        )
      ])
    );

    return {
      lightColor: theme.light,
      darkColor: theme.dark,
      /** A CSS background: the frame colour, or its wood or gold finish. */
      frame: frameBackground(frameStyle, theme.frame),
      /** Share of the board's width the frame takes on each side. */
      frameInset: FRAME_INSET,
      options: {
        pieces,
        lightSquareStyle: { backgroundColor: theme.light },
        darkSquareStyle: { backgroundColor: theme.dark },
        lightSquareNotationStyle: { color: theme.ink, fontWeight: 700, fontSize: '0.72rem' },
        darkSquareNotationStyle: { color: theme.labelOnDark, fontWeight: 700, fontSize: '0.72rem' }
      }
    };
  }, [boardTheme, pieceSet, customBoard, piecePalette, pieceEffect, frameStyle]);
}
