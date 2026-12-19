import { useEffect, useMemo, useRef, useState } from 'react';
import type React from 'react';

const MARK_COLOR = 'rgba(248, 113, 113, 0.6)';

/**
 * Right click a square to light it up, click it again to clear it. A right-drag still draws an
 * arrow, because the mark is only made when the button goes down and comes up on one square.
 * Put `handlers` on the element around the board and spread `marks` into the board's squareStyles.
 */
export function useBoardMarks(
  orientation: 'white' | 'black',
  fen: string,
  /** Share of the width taken by the frame on each side. */
  inset = 0
) {
  const [squares, setSquares] = useState<string[]>([]);
  const rightDown = useRef<string | null>(null);

  // A new position starts clean.
  useEffect(() => setSquares([]), [fen]);

  const squareAt = (event: React.MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const pad = box.width * inset;
    const inner = box.width - pad * 2;
    const column = Math.max(0, Math.min(7, Math.floor(((event.clientX - box.left - pad) / inner) * 8)));
    const row = Math.max(0, Math.min(7, Math.floor(((event.clientY - box.top - pad) / inner) * 8)));
    const file = orientation === 'white' ? column : 7 - column;
    const rank = orientation === 'white' ? 7 - row : row;
    return `${String.fromCharCode(97 + file)}${rank + 1}`;
  };

  const marks = useMemo(() => {
    const styles: Record<string, React.CSSProperties> = {};
    squares.forEach((square) => {
      styles[square] = { backgroundColor: MARK_COLOR };
    });
    return styles;
  }, [squares]);

  const handlers = {
    onMouseDown: (event: React.MouseEvent<HTMLElement>) => {
      if (event.button === 2) {
        rightDown.current = squareAt(event);
      } else if (event.button === 0) {
        setSquares((current) => (current.length ? [] : current));
      }
    },
    onContextMenu: (event: React.MouseEvent<HTMLElement>) => {
      event.preventDefault();
      const square = squareAt(event);
      const started = rightDown.current;
      rightDown.current = null;
      // Down and up on different squares was an arrow being drawn, not a mark.
      if (started !== square) return;
      setSquares((current) => (current.includes(square) ? current.filter((item) => item !== square) : [...current, square]));
    },
  };

  return { marks, handlers };
}
