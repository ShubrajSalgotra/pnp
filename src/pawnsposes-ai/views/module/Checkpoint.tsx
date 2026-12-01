import { useState } from 'react';
import { useProgress } from '../../lib/progress';
import { ALL_MODULES, useNav } from '../../lib/nav';
import { usePuzzle } from '../../hooks/usePuzzle';
import { Board } from '../../components/Board';
import { Icon, Status } from '../../components/ui';
import type { Module } from '../../types';

function PositionQuestion({ pkey, onResult }: { pkey: string; onResult: (clean: boolean) => void }) {
  const pz = usePuzzle(pkey, { intro: 'Tap a piece, then where it goes.', onSolve: onResult });
  return (
    <div className="pp-pz small">
      <Board {...pz.board} />
      <Status kind={pz.status.kind}>{pz.status.text}</Status>
    </div>
  );
}

export function Checkpoint({ m }: { m: Module }) {
  const { mod, updateMod } = useProgress();
  const nav = useNav();
  const [ans, setAns] = useState<Record<number, number>>({});
  const [posOk, setPosOk] = useState<boolean | null>(null);
  const [err, setErr] = useState('');
  const [result, setResult] = useState<{ score: number; pass: boolean } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const nq = m.quiz.length + (m.qpos ? 1 : 0);
  const need = m.concepts ? Math.ceil(nq * 0.75) : nq - 1;
  const passedBefore = !!mod(m.id).pass;

  function submit() {
    if (Object.keys(ans).length < m.quiz.length) {
      setErr('Answer every question first.');
      return;
    }
    setErr('');
    const score = m.quiz.reduce((a, q, qi) => a + (ans[qi] === q[2] ? 1 : 0), 0) + (posOk ? 1 : 0);
    const pass = score >= need;
    if (pass) updateMod(m.id, (p) => ({ ...p, pass: true }));
    setResult({ score, pass });
  }

  function retake() {
    setAns({});
    setPosOk(null);
    setResult(null);
    setAttempt((a) => a + 1);
  }

  const gk = ALL_MODULES.findIndex((x) => x.id === m.id);
  const next = ALL_MODULES.slice(gk + 1).find((x) => !mod(x.id).pass) || ALL_MODULES.find((x) => x.id !== m.id && !mod(x.id).pass);

  return (
    <div className="pp-mgrid">
      <div className="pp-card pp-pad" key={attempt}>
        <span className="pp-lbl">
          Checkpoint · {nq} questions · pass with {need}
        </span>
        {m.quiz.map((q, qi) => {
          const show = !!result;
          return (
            <div className="pp-qblock" key={qi}>
              <b>
                {qi + 1}. {q[0]}
              </b>
              <div className="pp-chips">
                {q[1].map((o, oi) => {
                  let cls = 'pp-chip';
                  if (show) {
                    if (oi === q[2]) cls += ' right';
                    else if (oi === ans[qi]) cls += ' wrong';
                  } else if (ans[qi] === oi) cls += ' on';
                  return (
                    <button
                      key={oi}
                      type="button"
                      className={cls}
                      disabled={show}
                      aria-pressed={ans[qi] === oi}
                      onClick={() => setAns({ ...ans, [qi]: oi })}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
              {show && q[3] && (
                <p className={'pp-qwhy ' + (ans[qi] === q[2] ? 'ok' : 'bad')}>
                  {ans[qi] === q[2] ? 'Correct. ' : `The answer: ${q[1][q[2]]}. `}
                  {q[3]}
                </p>
              )}
            </div>
          );
        })}
        {m.qpos && (
          <div className="pp-qblock">
            <b>
              {nq}. {m.qpos[1]}
            </b>
            <PositionQuestion pkey={m.qpos[0]} onResult={(clean) => setPosOk(clean)} />
          </div>
        )}
        {err && <p className="pp-err">{err}</p>}
        {!result && (
          <div className="pp-ctas">
            <button type="button" className="pp-btn gold" onClick={submit}>
              Check my answers
            </button>
          </div>
        )}
        {result && (
          <>
            <Status kind={result.pass ? 'ok' : 'bad'}>
              {result.pass
                ? `Passed with ${result.score} of ${nq}. Module complete!`
                : `${result.score} of ${nq}. You need ${need} to pass. Review the lesson and try again.`}
            </Status>
            <div className="pp-ctas">
              {result.pass ? (
                next ? (
                  <button type="button" className="pp-btn gold" onClick={() => nav.openModule(next.id)}>
                    Next: {next.t} <Icon name="arrow" />
                  </button>
                ) : (
                  <button type="button" className="pp-btn gold" onClick={() => nav.go({ view: 'path' })}>
                    All modules complete!
                  </button>
                )
              ) : (
                <>
                  <button type="button" className="pp-btn ghost" onClick={() => nav.go({ step: 'lesson' })}>
                    Back to the lesson
                  </button>
                  <button type="button" className="pp-btn gold" onClick={retake}>
                    Retake
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </div>
      <div className="pp-card">
        <span className="pp-lbl">How it works</span>
        <p>
          Answer every question{m.qpos ? ' and solve the position' : ''}. Get {need} of {nq} right and the module is
          complete. You can retake it any time.
        </p>
        {passedBefore && (
          <p className="pp-tag g">
            <Icon name="check" /> Already passed
          </p>
        )}
      </div>
    </div>
  );
}
