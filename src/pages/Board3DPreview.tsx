import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Chess, type Square } from 'chess.js';
import { createBoard3D, type BoardView, type PlacedPiece } from '../components/chess3d/createBoard3D';
import './board-design-preview.css';

const VIEW_LABELS: Record<BoardView, string> = {
  white: 'White side',
  black: 'Black side',
  top: 'Top view',
};

const Board3DPreview: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<ReturnType<typeof createBoard3D> | null>(null);
  const clickRef = useRef<(square: string) => void>(() => {});
  const game = useRef(new Chess()).current;

  const [fen, setFen] = useState(game.fen());
  const [selected, setSelected] = useState<string | null>(null);
  const [view, setView] = useState<BoardView>('white');
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => {
    try {
      boardRef.current = createBoard3D(containerRef.current!, (square) => clickRef.current(square));
    } catch (error) {
      console.error('3D board could not start', error);
      setUnsupported(true);
    }
    return () => {
      boardRef.current?.dispose();
      boardRef.current = null;
    };
  }, []);

  const targets = useMemo(
    () =>
      selected
        ? game.moves({ square: selected as Square, verbose: true }).map((move) => ({
            to: move.to as string,
            isCapture: Boolean(move.captured),
          }))
        : [],
    // `fen` stands for the state held inside `game`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selected, fen, game]
  );

  useEffect(() => {
    const position: PlacedPiece[] = [];
    game.board().forEach((row) =>
      row.forEach((piece) => {
        if (piece) position.push(piece);
      })
    );
    boardRef.current?.setPosition(position);
  }, [fen, game]);

  useEffect(() => {
    const history = game.history({ verbose: true });
    const king = game.inCheck()
      ? game
          .board()
          .flat()
          .find((piece) => piece?.type === 'k' && piece.color === game.turn())
      : null;
    boardRef.current?.setMarks({
      selected,
      targets,
      lastMove: history[history.length - 1] ?? null,
      check: king?.square ?? null,
    });
  }, [fen, selected, targets, game]);

  const handleSquare = useCallback(
    (square: string) => {
      if (selected && targets.some((target) => target.to === square)) {
        game.move({ from: selected, to: square, promotion: 'q' });
        setSelected(null);
        setFen(game.fen());
        return;
      }
      const piece = game.get(square as Square);
      setSelected(piece && piece.color === game.turn() && square !== selected ? square : null);
    },
    [game, selected, targets]
  );
  clickRef.current = handleSquare;

  const changeView = (next: BoardView) => {
    setView(next);
    boardRef.current?.setView(next);
  };

  const undo = () => {
    game.undo();
    setSelected(null);
    setFen(game.fen());
  };

  const restart = () => {
    game.reset();
    setSelected(null);
    setFen(game.fen());
  };

  const mover = game.turn() === 'w' ? 'White' : 'Black';
  let status = `${mover} to move${game.inCheck() ? ' · Check' : ''}`;
  if (game.isCheckmate()) status = `Checkmate · ${mover === 'White' ? 'Black' : 'White'} wins`;
  else if (game.isDraw()) status = 'Draw';

  return (
    <main className="board-preview">
      <div className="board-preview__topline">
        <a className="board-preview__brand" href="/" aria-label="Pawnsposes home">
          <img className="board-preview__brand-mark" src="/pnp_logo.jpeg" alt="" />
          <span>PAWNSPOSES</span>
        </a>
        <nav className="board-preview__switch" aria-label="Board style">
          <Link to="/board-preview">2D</Link>
          <span aria-current="page">3D</span>
        </nav>
      </div>

      <section className="board-preview__stage" aria-label="3D chessboard preview">
        {unsupported ? (
          <p className="board-preview__unsupported">
            This device cannot show the 3D board. <Link to="/board-preview">Use the 2D board.</Link>
          </p>
        ) : (
          <div className="board-preview__canvas" ref={containerRef} />
        )}

        <p className="board-preview__game-status" role="status">
          {status}
        </p>

        <div className="board-preview__controls">
          {(Object.keys(VIEW_LABELS) as BoardView[]).map((option) => (
            <button
              type="button"
              key={option}
              aria-pressed={view === option}
              onClick={() => changeView(option)}
            >
              {VIEW_LABELS[option]}
            </button>
          ))}
          <span className="board-preview__controls-divider" />
          <button type="button" onClick={undo} disabled={game.history().length === 0}>
            Undo
          </button>
          <button type="button" onClick={restart}>
            New game
          </button>
        </div>

        <p className="board-preview__hint">
          Click a piece, then a highlighted square. Drag to rotate, scroll or pinch to zoom.
        </p>
      </section>
    </main>
  );
};

export default Board3DPreview;
