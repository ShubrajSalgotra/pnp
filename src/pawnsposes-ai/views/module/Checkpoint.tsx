import { useState } from 'react';
import { useProgress } from '../../lib/progress';
import { ALL_MODULES, useNav } from '../../lib/nav';
import { Icon, ProgressBar, Status } from '../../components/ui';
import type { Module, Topic } from '../../types';
import { QuestionView } from './QuestionView';

export function Checkpoint({ m, topic }: { m: Module; topic: Topic }) {
  const { mod, updateMod } = useProgress();
  const nav = useNav();
  const [i, setI] = useState(0);
  const [marks, setMarks] = useState<Record<number, boolean>>({});
  const [attempt, setAttempt] = useState(0);
  const list = topic.check;
  const total = list.length;
  const need = topic.pass;
  const score = Object.values(marks).filter(Boolean).length;

  const gk = ALL_MODULES.findIndex((x) => x.id === m.id);
  const next = ALL_MODULES.slice(gk + 1).find((x) => !mod(x.id).pass) || ALL_MODULES.find((x) => x.id !== m.id && !mod(x.id).pass);

  const forward = () => {
    if (i === total - 1 && score >= need) updateMod(m.id, (p) => ({ ...p, pass: true }));
    setI(i + 1);
    document.querySelector('.ppai .pp-full')?.scrollTo(0, 0);
  };
  const retake = () => {
    setMarks({});
    setI(0);
    setAttempt((a) => a + 1);
  };

  if (i >= total) {
    const pass = score >= need;
    return (
      <div className="pp-card pp-pad pp-readonly">
        <span className="pp-lbl">Checkpoint result</span>
        <Status kind={pass ? 'ok' : 'bad'}>
          {pass
            ? `Passed with ${score} of ${total}. Topic complete!`
            : `${score} of ${total}. You need ${need} to pass. Review the lesson and try again.`}
        </Status>
        <div className="pp-ctas">
          {!pass && (
            <button type="button" className="pp-btn ghost" onClick={() => nav.go({ step: 'lesson' })}>
              Back to the lesson
            </button>
          )}
          <button type="button" className="pp-btn ghost" onClick={retake}>
            Retake
          </button>
          {pass &&
            (next ? (
              <button type="button" className="pp-btn gold" onClick={() => nav.openModule(next.id)}>
                Next: {next.t} <Icon name="arrow" />
              </button>
            ) : (
              <button type="button" className="pp-btn gold" onClick={() => nav.go({ view: 'path' })}>
                All topics complete!
              </button>
            ))}
        </div>
      </div>
    );
  }

  // Questions with no single move are marked by the student after seeing the answer.
  const q = list[i];
  const selfMarked = !q.options && !q.moves;
  const mark = (right: boolean) => setMarks((s) => ({ ...s, [i]: right }));

  return (
    <>
      <ProgressBar value={(i / total) * 100} />
      <QuestionView
        key={`${attempt}-${i}`}
        q={q}
        onResult={(right) => setMarks((s) => (i in s ? s : { ...s, [i]: right }))}
        head={
          <span className="pp-lbl">
            Question {i + 1} of {total} · pass with {need} · score {score}
            {mod(m.id).pass ? ' · already passed' : ''}
          </span>
        }
        foot={(answered) => (
          <div className="pp-ctas">
            {selfMarked &&
              answered &&
              [true, false].map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  className={'pp-chip' + (marks[i] === v ? ' on' : '')}
                  aria-pressed={marks[i] === v}
                  onClick={() => mark(v)}
                >
                  {v ? 'I got it right' : 'I missed it'}
                </button>
              ))}
            <button type="button" className="pp-btn gold" onClick={forward} disabled={!answered || !(i in marks)}>
              {i === total - 1 ? 'See my result' : 'Next question'} <Icon name="arrow" />
            </button>
          </div>
        )}
      />
    </>
  );
}
