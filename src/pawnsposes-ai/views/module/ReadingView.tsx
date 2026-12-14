import type { ReactNode } from 'react';
import { ExamplePlayer } from '../../components/ExamplePlayer';
import { Rich } from '../../components/Rich';
import type { Block, Example, Reading } from '../../types';

type BoardBlock = Extract<Block, { board: unknown }>;

const isBoard = (b: Block): b is BoardBlock => 'board' in b;

const toExample = (title: string, b: BoardBlock): Example => ({
  title,
  fen: b.board.fen,
  side: b.board.side,
  moves: b.board.moves,
  notes: [],
  intro: b.board.moves.length
    ? 'Press the arrow to play the moves.'
    : `${b.board.side === 'w' ? 'White' : 'Black'} to move.`,
});

interface Props {
  reading: Reading;
  head: ReactNode;
  intro?: ReactNode;
  foot: ReactNode;
}

/** One lesson part or example: its text and boards. */
export function ReadingView({ reading, head, intro, foot }: Props) {
  const boards = reading.blocks.filter(isBoard);
  const heading = (
    <div className="pp-exhead">
      {reading.group && <span className="pp-lbl">{reading.group}</span>}
      <h2 className="pp-extitle">{reading.title}</h2>
      {head}
    </div>
  );

  // One board: it stays beside the text. Several: each sits where the text talks about it.
  if (boards.length === 1) {
    return (
      <ExamplePlayer
        ex={toExample(reading.title, boards[0])}
        top={
          <>
            {heading}
            {intro}
          </>
        }
        bottom={
          <>
            {reading.blocks.map((b, i) => (isBoard(b) ? null : <Rich key={i} md={b.md} />))}
            {foot}
          </>
        }
      />
    );
  }

  return (
    <div className="pp-card pp-pad pp-readonly">
      {heading}
      {intro}
      {reading.blocks.map((b, i) =>
        isBoard(b) ? <ExamplePlayer key={i} keys={false} ex={toExample(reading.title, b)} /> : <Rich key={i} md={b.md} />,
      )}
      {foot}
    </div>
  );
}
