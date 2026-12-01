import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PawnsposesPiece,
  PIECE_NAMES,
  PIECE_SETS,
  type PieceCode,
  type PieceKind,
  type PieceSetId,
} from '../components/chess/PawnsposesPiece';
import { BOARD_THEMES, type BoardThemeId } from '../components/chess/boardThemes';
import './board-design-preview.css';

const ranks = [8, 7, 6, 5, 4, 3, 2, 1];
const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const initialPosition: Record<string, PieceCode> = {};

files.forEach((file) => {
  initialPosition[`${file}8`] = 'br';
  initialPosition[`${file}7`] = 'bp';
  initialPosition[`${file}2`] = 'wp';
  initialPosition[`${file}1`] = 'wr';
});
initialPosition.e8 = 'bk';
initialPosition.d8 = 'bq';
initialPosition.c8 = 'bb';
initialPosition.f8 = 'bb';
initialPosition.b8 = 'bn';
initialPosition.g8 = 'bn';
initialPosition.e1 = 'wk';
initialPosition.d1 = 'wq';
initialPosition.c1 = 'wb';
initialPosition.f1 = 'wb';
initialPosition.b1 = 'wn';
initialPosition.g1 = 'wn';

const BoardDesignPreview: React.FC = () => {
  const [themeId, setThemeId] = useState<BoardThemeId>('forest');
  const [pieceSet, setPieceSet] = useState<PieceSetId>('signature');
  const theme = BOARD_THEMES.find((item) => item.id === themeId)!;
  const set = PIECE_SETS.find((item) => item.id === pieceSet)!;
  const themeVariables = {
    '--square-light': theme.light,
    '--square-dark': theme.dark,
    '--board-frame': theme.frame,
    '--pnp-white': theme.whitePiece,
    '--pnp-black': theme.blackPiece,
    '--pnp-ink': theme.ink,
    '--label-on-dark': theme.labelOnDark,
  } as React.CSSProperties;

  return (
    <main className="board-preview" style={themeVariables}>
      <div className="board-preview__topline">
        <a className="board-preview__brand" href="/" aria-label="Pawnsposes home">
          <img className="board-preview__brand-mark" src="/pnp_logo.jpeg" alt="" />
          <span>PAWNSPOSES</span>
        </a>
        <nav className="board-preview__switch" aria-label="Board style">
          <span aria-current="page">2D</span>
          <Link to="/board-preview-3d">3D</Link>
        </nav>
      </div>

      <section className="board-preview__intro">
        <p className="board-preview__eyebrow">A new point of view</p>
        <h1>A board that feels like <em>ours.</em></h1>
        <p className="board-preview__lede">
          A considered playing surface, with every piece drawn for Pawnsposes.
          This is a visual direction study—not yet applied to your games.
        </p>
      </section>

      <section className="board-preview__showcase" aria-label="Chessboard design proposal">
        <div className="board-preview__board-column">
          <div className="board-preview__player board-preview__player--top">
            <div className="board-preview__avatar board-preview__avatar--dark">B</div>
            <div>
              <span className="board-preview__player-name">The quiet strategist</span>
              <span className="board-preview__player-meta">BLACK · 1,840</span>
            </div>
            <span className="board-preview__turn board-preview__turn--dark">●</span>
          </div>

          <div className="board-preview__frame">
            <div
              className="board-preview__grid"
              role="img"
              aria-label={`Starting chess position, ${theme.name} board with ${set.name} pieces`}
            >
              {ranks.flatMap((rank) =>
                files.map((file, fileIndex) => {
                  const square = `${file}${rank}`;
                  const piece = initialPosition[square];
                  const isLight = (rank + fileIndex) % 2 === 0;
                  return (
                    <div
                      className={`board-preview__square ${isLight ? 'board-preview__square--light' : 'board-preview__square--dark'}`}
                      key={square}
                    >
                      {fileIndex === 0 && (
                        <span className="board-preview__coordinate board-preview__coordinate--rank">
                          {rank}
                        </span>
                      )}
                      {rank === 1 && (
                        <span className="board-preview__coordinate board-preview__coordinate--file">
                          {file}
                        </span>
                      )}
                      {piece && (
                        <PawnsposesPiece className="pnp-piece" piece={piece} set={pieceSet} />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="board-preview__player board-preview__player--bottom">
            <div className="board-preview__avatar board-preview__avatar--light">W</div>
            <div>
              <span className="board-preview__player-name">Your next best move</span>
              <span className="board-preview__player-meta">WHITE · 1,920</span>
            </div>
            <span className="board-preview__turn board-preview__turn--active">YOUR MOVE</span>
          </div>
        </div>

        <aside className="board-preview__notes">
          <h2>Make it yours.</h2>
          <p>Pick a board colour and a piece style. Any theme works with any set.</p>

          <h3 id="theme-heading">Board theme</h3>
          <div className="board-preview__themes" role="group" aria-labelledby="theme-heading">
            {BOARD_THEMES.map((item) => (
              <button
                type="button"
                className="board-preview__option"
                key={item.id}
                aria-pressed={item.id === themeId}
                onClick={() => setThemeId(item.id)}
              >
                <span
                  className="board-preview__theme-chip"
                  style={{
                    background: `conic-gradient(${item.dark} 25%, ${item.light} 0 50%, ${item.dark} 0 75%, ${item.light} 0)`,
                    borderColor: item.frame,
                  }}
                />
                {item.name}
              </button>
            ))}
          </div>

          <h3 id="set-heading">Piece style</h3>
          <div className="board-preview__sets" role="group" aria-labelledby="set-heading">
            {PIECE_SETS.map((item) => (
              <button
                type="button"
                className="board-preview__option"
                key={item.id}
                aria-pressed={item.id === pieceSet}
                onClick={() => setPieceSet(item.id)}
              >
                <span className="board-preview__set-sample" aria-hidden="true">
                  <PawnsposesPiece piece="wk" set={item.id} />
                  <PawnsposesPiece piece="bn" set={item.id} />
                </span>
                {item.name}
              </button>
            ))}
          </div>
          <p className="board-preview__set-note">{set.note}</p>

          <div className="board-preview__piece-strip" aria-label={`All pieces in the ${set.name} set`}>
            {(['k', 'q', 'r', 'b', 'n', 'p'] as PieceKind[]).map((kind) => (
              <div className="board-preview__piece-sample" key={kind}>
                {(['w', 'b'] as const).map((side) => (
                  <PawnsposesPiece
                    className="pnp-piece"
                    key={side}
                    piece={`${side}${kind}`}
                    set={pieceSet}
                  />
                ))}
                <span>{PIECE_NAMES[kind]}</span>
              </div>
            ))}
          </div>

          <div className="board-preview__prototype-note">
            <span aria-hidden="true">✦</span>
            <p>Prototype only. Your existing boards are unchanged.</p>
          </div>
        </aside>
      </section>

      <footer className="board-preview__footer">
        <span>PAWNSPOSES · BOARD STUDY 01</span>
        <span>ORIGINAL PIECES · DRAWN IN SVG</span>
      </footer>
    </main>
  );
};

export default BoardDesignPreview;
