import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { usePuzzle } from '../../hooks/usePuzzle';
import { Board } from '../../components/Board';
import { Rich } from '../../components/Rich';
import { Icon, Status } from '../../components/ui';
import { legalDests, sideToMove } from '../../lib/chess';
import type { PuzzleStep, Question } from '../../types';

interface Props {
  q: Question;
  head: ReactNode;
  /** Buttons under the question. Receives true once the answer is out. */
  foot: (answered: boolean) => ReactNode;
  /** Called with true when the first try was right. */
  onResult: (right: boolean) => void;
}

/** The student plays every other move of the answer line; the replies are automatic. */
function toSteps(q: Question): PuzzleStep[] {
  const moves = q.moves || [];
  const out: PuzzleStep[] = [];
  for (let i = 0; i < moves.length; i += 2) {
    const fen = i ? moves[i - 1].fen : q.fen!;
    out.push({ fen, legal: legalDests(fen), accept: [moves[i].uci], reply: moves[i + 1]?.uci });
  }
  return out;
}

/** A practice exercise or checkpoint question: choices, moves on the board, or think and reveal. */
export function QuestionView({ q, head, foot, onResult }: Props) {
  const steps = useMemo(() => toSteps(q), [q]);
  const [picked, setPicked] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  const [hinted, setHinted] = useState(false);
  const pz = usePuzzle(steps, {
    onSolve: (clean) => {
      setShown(true);
      onResult(clean);
    },
  });
  const playable = steps.length > 0 && !q.options;
  const answered = q.options ? picked !== null : shown;

  const pick = (j: number) => {
    if (picked !== null) return;
    setPicked(j);
    onResult(j === q.correct);
  };
  const reveal = () => {
    setShown(true);
    if (playable) {
      pz.answer();
      onResult(false);
    }
  };

  const body = (
    <div className="pp-side">
      {head}
      <h3 className="pp-q">{q.title}</h3>
      {q.task && <Rich md={q.task} />}
      {!q.task && q.fen && <p>Find the best move. {sideToMove(q.fen) === 'w' ? 'White' : 'Black'} to move.</p>}
      {q.options && (
        <div className="pp-mcopts">
          {q.options.map((o, j) => (
            <button
              key={j}
              type="button"
              className={'pp-mco' + (answered && j === q.correct ? ' right' : '') + (picked === j && j !== q.correct ? ' wrong' : '')}
              onClick={() => pick(j)}
            >
              <span>{'ABCD'[j]}</span>
              {o}
            </button>
          ))}
        </div>
      )}
      {playable && <Status kind={pz.status.kind}>{pz.status.text}</Status>}
      {q.options && answered && (
        <Status kind={picked === q.correct ? 'ok' : 'bad'}>
          {picked === q.correct ? 'Correct.' : `Not quite. The answer is ${'ABCD'[q.correct!]}.`}
        </Status>
      )}
      {!q.options && !answered && (
        <div className="pp-acts">
          {(playable || q.hint) && (
            <button
              type="button"
              className="pp-btn ghost sm"
              onClick={() => {
                setHinted(true);
                if (playable) pz.hint();
              }}
            >
              <Icon name="bulb" />
              Hint
            </button>
          )}
          <button type="button" className="pp-btn ghost sm" onClick={reveal}>
            <Icon name="eye" />
            Show answer
          </button>
        </div>
      )}
      {hinted && q.hint && !answered && <p>{q.hint}</p>}
      {answered && q.explain && <Rich md={q.explain} className="pp-kbox" />}
      {foot(answered)}
    </div>
  );

  if (!q.fen) return <div className="pp-mcwrap">{body}</div>;
  return (
    <div className="pp-pzpage">
      {playable ? <Board {...pz.board} /> : <Board fen={q.fen} orientation={sideToMove(q.fen)} />}
      {body}
    </div>
  );
}
