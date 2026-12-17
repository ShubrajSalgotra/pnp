import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useBoardTouchTap } from '../../hooks/useBoardTouchTap';
import { cn } from '../../utils/cn';
import { useBoardStyle } from './boardStyle';
import { Chessboard, type Arrow } from 'react-chessboard';
import { Chess } from 'chess.js';
import { useChessSounds } from '../../hooks/useChessSounds';
import {
  HOVER_LEGAL_TINT,
  LAST_MOVE_TINT,
  LEGAL_CAPTURE_RING,
  LEGAL_MOVE_DOT,
  rejectIllegalDrop,
} from '../../utils/chessboardTheme';

export type ChessArrow = Arrow | [string, string, string?];

export interface ChessboardViewProps {
  fen: string;
  boardOrientation?: 'white' | 'black';
  isInteractive?: boolean;
  allowPieceDragging?: boolean;
  onPieceDrop?: (sourceSquare: string, targetSquare: string) => boolean;
  onPieceClick?: (square: string) => void;
  onSquareClick?: (square: string) => void;
  onBoardMouseDown?: (square: string, event: React.MouseEvent<HTMLDivElement>) => void;
  onBoardMouseUp?: (square: string, event: React.MouseEvent<HTMLDivElement>) => void;
  onSquareRightClick?: (square: string) => void;
  lastMove?: { from: string; to: string; toTint?: string } | null;
  selectedSquare?: string | null;
  legalTargets?: Array<{ to: string; isCapture?: boolean }>;
  customSquareStyles?: Record<string, React.CSSProperties>;
  customArrows?: ChessArrow[];
  onArrowsChange?: (arrows: Arrow[]) => void;
  allowDrawingArrows?: boolean;
  clearArrowsOnClick?: boolean;
  arrowResetKey?: number;
  showNotation?: boolean;
  showExternalCoordinates?: boolean;
  animationDuration?: number;
  theme?: 'purple' | 'forest' | 'wood' | 'classic' | 'gold';
  className?: string;
  autoCheckHighlight?: boolean;
  isLoading?: boolean;
}

export const ChessboardView: React.FC<ChessboardViewProps> = ({
  fen,
  boardOrientation = 'white',
  isInteractive = true,
  allowPieceDragging = true,
  onPieceDrop,
  onPieceClick,
  onSquareClick,
  onBoardMouseDown,
  onBoardMouseUp,
  onSquareRightClick,
  lastMove = null,
  selectedSquare = null,
  legalTargets = [],
  customSquareStyles = {},
  customArrows = [],
  onArrowsChange,
  allowDrawingArrows = true,
  clearArrowsOnClick = true,
  arrowResetKey,
  showNotation = true,
  showExternalCoordinates = false,
  animationDuration = 200,
  theme = 'purple',
  className = '',
  autoCheckHighlight = true,
  isLoading = false,
}) => {
  // Square colours and pieces follow the board the player chose on the dashboard.
  const boardStyle = useBoardStyle();
  const { playIllegal } = useChessSounds();
  const touch = useBoardTouchTap(
    boardOrientation,
    fen,
    (square, piece) => {
      if (!isInteractive) return;
      if (piece && onPieceClick) onPieceClick(square);
      else onSquareClick?.(square);
    },
    boardStyle.frameInset
  );
  // Squares the player lights up with a right click (a right-drag draws an arrow instead).
  const [redSquares, setRedSquares] = useState<string[]>([]);
  const rightDownSquare = useRef<string | null>(null);
  useEffect(() => setRedSquares([]), [fen]);
  const { lightColor, darkColor } = boardStyle;

  // Normalize arrows to react-chessboard Arrow[] format
  const normalizedArrows = useMemo((): Arrow[] => {
    return customArrows.map((arrow): Arrow => {
      if (Array.isArray(arrow)) {
        return {
          startSquare: arrow[0],
          endSquare: arrow[1],
          color: arrow[2] || 'rgba(255, 170, 0, 0.8)',
        };
      }
      return {
        startSquare: arrow.startSquare,
        endSquare: arrow.endSquare,
        color: arrow.color || 'rgba(255, 170, 0, 0.8)',
      };
    });
  }, [customArrows]);

  // Find checked king if king is in check
  const inCheckSquare = useMemo(() => {
    if (!autoCheckHighlight) return null;
    try {
      const chess = new Chess(fen);
      if (chess.inCheck()) {
        const turn = chess.turn();
        // Locate king of side to move
        const board = chess.board();
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            const piece = board[r][c];
            if (piece && piece.type === 'k' && piece.color === turn) {
              return piece.square;
            }
          }
        }
      }
    } catch {
      // ignore invalid fen
    }
    return null;
  }, [autoCheckHighlight, fen]);

  // Build merged square styles
  const computedSquareStyles = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = {};

    // 1. Last move highlights
    if (lastMove) {
      const defaultTint =
        theme === 'purple' ? 'rgba(244, 114, 182, 0.6)' : LAST_MOVE_TINT;
      const highlightTint = lastMove.toTint || defaultTint;
      const pinkGlow =
        theme === 'purple' ? 'inset 0 0 12px rgba(244, 114, 182, 0.85)' : undefined;

      if (lastMove.from) {
        styles[lastMove.from] = {
          backgroundColor: defaultTint,
          boxShadow: pinkGlow,
        };
      }
      if (lastMove.to) {
        styles[lastMove.to] = {
          backgroundColor: highlightTint,
          boxShadow: pinkGlow,
        };
      }
    }

    // 2. Selected square highlight
    if (selectedSquare) {
      styles[selectedSquare] = {
        ...(styles[selectedSquare] || {}),
        backgroundColor: 'rgba(255, 235, 59, 0.62)',
        boxShadow: 'inset 0 0 0 4px rgba(245, 158, 11, 0.95), inset 0 0 18px rgba(255, 193, 7, 0.7)',
      };
    }

    // 3. Legal move targets
    legalTargets.forEach(({ to, isCapture }) => {
      styles[to] = {
        ...(styles[to] || {}),
        backgroundImage: isCapture ? LEGAL_CAPTURE_RING : LEGAL_MOVE_DOT,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        cursor: 'pointer',
      };
    });

    // 3b. Squares lit with a right click
    redSquares.forEach((square) => {
      styles[square] = { ...(styles[square] || {}), backgroundColor: 'rgba(248, 113, 113, 0.6)' };
    });

    // 4. In-check king glow
    if (inCheckSquare) {
      styles[inCheckSquare] = {
        ...(styles[inCheckSquare] || {}),
        backgroundColor: 'rgba(239, 68, 68, 0.85)',
        boxShadow:
          '0 0 24px 8px rgba(239, 68, 68, 0.95), inset 0 0 16px rgba(239, 68, 68, 0.95)',
      };
    }

    // 5. Custom overrides
    Object.entries(customSquareStyles).forEach(([square, style]) => {
      styles[square] = {
        ...(styles[square] || {}),
        ...style,
      };
    });

    return styles;
  }, [customSquareStyles, inCheckSquare, lastMove, legalTargets, redSquares, selectedSquare, theme]);

  const handleDrop = ({
    sourceSquare,
    targetSquare,
  }: {
    sourceSquare: string;
    targetSquare: string | null;
  }) => {
    if (!isInteractive || !onPieceDrop || !targetSquare) return false;
    // Picked up and put back where it was: nothing happened.
    if (sourceSquare === targetSquare) return false;
    // Not a legal move: the piece goes back with a buzz, and the page counts nothing as a mistake.
    if (rejectIllegalDrop(fen, sourceSquare, targetSquare)) {
      playIllegal();
      return false;
    }
    return onPieceDrop(sourceSquare, targetSquare);
  };

  const handleSquare = ({ square, piece }: { square: string; piece?: unknown }) => {
    if (!isInteractive || !onSquareClick || (piece && onPieceClick)) return;
    onSquareClick(square);
  };

  const squareFromPointer = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const inset = bounds.width * boardStyle.frameInset;
    const inner = bounds.width - inset * 2;
    const column = Math.max(0, Math.min(7, Math.floor(((event.clientX - bounds.left - inset) / inner) * 8)));
    const row = Math.max(0, Math.min(7, Math.floor(((event.clientY - bounds.top - inset) / inner) * 8)));
    const fileIndex = boardOrientation === 'white' ? column : 7 - column;
    const rank = boardOrientation === 'white' ? 7 - row : row;
    return `${String.fromCharCode(97 + fileIndex)}${rank + 1}`;
  };

  const handleBoardMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.button === 2) {
      rightDownSquare.current = squareFromPointer(event);
      return;
    }
    if (event.button === 0) setRedSquares((current) => (current.length ? [] : current));
    if (!isInteractive || event.button !== 0 || !onBoardMouseDown) return;
    onBoardMouseDown(squareFromPointer(event), event);
  };

  const handleBoardMouseUp = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isInteractive || event.button !== 0 || !onBoardMouseUp) return;
    onBoardMouseUp(squareFromPointer(event), event);
  };

  const handleBoardContextMenu = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    const square = squareFromPointer(event);
    // Pressed and released on the same square: a mark. Otherwise it was an arrow being drawn.
    if (rightDownSquare.current !== square) {
      rightDownSquare.current = null;
      return;
    }
    rightDownSquare.current = null;
    setRedSquares((current) => (current.includes(square) ? current.filter((item) => item !== square) : [...current, square]));
    if (isInteractive && onSquareRightClick) onSquareRightClick(square);
  };

  const ranks =
    boardOrientation === 'white'
      ? ['8', '7', '6', '5', '4', '3', '2', '1']
      : ['1', '2', '3', '4', '5', '6', '7', '8'];
  const files =
    boardOrientation === 'white'
      ? ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
      : ['h', 'g', 'f', 'e', 'd', 'c', 'b', 'a'];

  const boardContent = (
    <div
      className="relative h-full w-full rounded-[1.1rem] overflow-hidden review-chessboard shadow-2xl"
      style={{ background: boardStyle.frame, padding: `${boardStyle.frameInset * 100}%` }}
      onPointerDown={touch.onPointerDown}
      onPointerUp={touch.onPointerUp}
      onClickCapture={touch.onClickCapture}
      onMouseDown={handleBoardMouseDown}
      onMouseUp={handleBoardMouseUp}
      onContextMenu={handleBoardContextMenu}
    >
      <Chessboard
        key={arrowResetKey}
        options={{
          position: fen,
          boardOrientation,
          allowDragging: isInteractive && allowPieceDragging,
          allowDragOffBoard: false,
          dragActivationDistance: 2,
          animationDurationInMs: animationDuration,
          showAnimations: true,
          showNotation,
          squareStyles: computedSquareStyles,
          arrows: normalizedArrows,
          allowDrawingArrows,
          clearArrowsOnClick,
          clearArrowsOnPositionChange: true,
          pieces: boardStyle.options.pieces,
          lightSquareStyle: boardStyle.options.lightSquareStyle,
          darkSquareStyle: boardStyle.options.darkSquareStyle,
          lightSquareNotationStyle: {
            color: darkColor,
            fontWeight: 700,
            fontSize: '0.72rem',
          },
          darkSquareNotationStyle: {
            color: lightColor,
            fontWeight: 700,
            fontSize: '0.72rem',
          },
          dropSquareStyle: {
            backgroundColor: HOVER_LEGAL_TINT,
            boxShadow: 'none',
          },
          draggingPieceStyle: {
            transform: 'scale(1.08)',
            filter: 'drop-shadow(0 10px 16px rgba(0, 0, 0, 0.35))',
            cursor: 'grabbing',
          },
          boardStyle: {
            borderRadius: '0.5rem',
            width: '100%',
            height: '100%',
            touchAction: 'none',
          },
          onPieceDrop: handleDrop,
          onPieceClick: onPieceClick
            ? ({ square }) => {
                if (isInteractive && square) onPieceClick(square);
              }
            : undefined,
          onSquareClick: handleSquare,
          onArrowsChange: onArrowsChange
            ? ({ arrows }) => onArrowsChange(arrows)
            : undefined,
        }}
      />

      {isLoading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/40 backdrop-blur-xs">
          <div className="flex items-center gap-2.5 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 shadow-md dark:bg-slate-900/90 dark:text-slate-100">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-600 border-t-transparent" />
            <span>Loading position…</span>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className={cn('relative mx-auto w-full select-none max-w-[760px]', className)}>
      {showExternalCoordinates ? (
        <div className="flex flex-col items-center w-full">
          <div className="flex items-stretch w-full">
            <div className="flex flex-col justify-around h-full w-5 sm:w-6 pr-1.5 select-none text-slate-400 font-semibold text-xs sm:text-sm">
              {ranks.map((rank) => (
                <span key={rank} className="flex aspect-square items-center justify-center">
                  {rank}
                </span>
              ))}
            </div>
            <div className="relative flex-1 aspect-square">{boardContent}</div>
          </div>
          <div className="flex w-full pl-5 sm:pl-6 pt-2 select-none text-slate-400 font-semibold text-xs sm:text-sm">
            {files.map((file) => (
              <span key={file} className="flex-1 text-center">
                {file}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="relative aspect-square w-full">{boardContent}</div>
      )}
    </div>
  );
};
