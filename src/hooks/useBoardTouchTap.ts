import { useRef } from 'react';
import type React from 'react';
import { Chess, type Square } from 'chess.js';

/**
 * Phones send no `click` after a tap on the board, so tap-to-move never fired there.
 * This turns a quick touch into the same square click the mouse would have made.
 * Put the returned handlers on the element that wraps the board.
 */
export function useBoardTouchTap(
  orientation: 'white' | 'black',
  fen: string,
  onSquare: (square: string, piece: { pieceType: string } | null) => void,
  /** Share of the width taken by the frame on each side. */
  inset = 0
) {
  const down = useRef<{ x: number; y: number; at: number } | null>(null);
  const lastTap = useRef(0);

  return {
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'mouse') return;
      down.current = { x: event.clientX, y: event.clientY, at: Date.now() };
    },
    onPointerUp: (event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'mouse' || !down.current) return;
      const start = down.current;
      down.current = null;
      // A drag or a long press is not a tap.
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 12 || Date.now() - start.at > 700) return;

      const box = event.currentTarget.getBoundingClientRect();
      const pad = box.width * inset;
      const inner = box.width - pad * 2;
      const column = Math.max(0, Math.min(7, Math.floor(((event.clientX - box.left - pad) / inner) * 8)));
      const row = Math.max(0, Math.min(7, Math.floor(((event.clientY - box.top - pad) / inner) * 8)));
      const file = orientation === 'white' ? column : 7 - column;
      const rank = orientation === 'white' ? 7 - row : row;
      const square = `${String.fromCharCode(97 + file)}${rank + 1}`;

      let piece: { pieceType: string } | null = null;
      try {
        const found = new Chess(fen).get(square as Square);
        if (found) piece = { pieceType: found.color + found.type.toUpperCase() };
      } catch {
        /* unreadable position: treat the square as empty */
      }
      lastTap.current = Date.now();
      onSquare(square, piece);
    },
    // Some phones send a click as well; ignore it so the tap is not counted twice.
    onClickCapture: (event: React.MouseEvent<HTMLElement>) => {
      if (Date.now() - lastTap.current < 800) {
        event.stopPropagation();
        event.preventDefault();
      }
    }
  };
}
