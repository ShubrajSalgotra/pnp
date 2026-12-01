import { useEffect } from 'react';
import { useProgress } from '../../lib/progress';
import { ExamplePlayer } from '../../components/ExamplePlayer';
import { Icon } from '../../components/ui';
import type { Module } from '../../types';
import { NextButton } from './shared';

/** Lesson for modules written as a short text (Level 1). */
export function SimpleLesson({ m }: { m: Module }) {
  const { updateMod } = useProgress();
  useEffect(() => updateMod(m.id, (p) => (p.lesson ? p : { ...p, lesson: true })), [m.id, updateMod]);
  return (
    <div className="pp-mgrid">
      <div className="pp-card pp-pad">
        <div className="pp-ltext">
          {(m.lesson || []).map((x, i) => (
            <p key={i}>{x}</p>
          ))}
        </div>
        <div className="pp-ctas">
          <NextButton to="examples" label="See it on the board" />
        </div>
      </div>
      <div className="pp-card">
        <span className="pp-lbl">Key ideas</span>
        <ul className="pp-ticks">
          {m.key.map((x, i) => (
            <li key={i}>
              <Icon name="check" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Lesson for modules split into concepts, each with notes and an example. */
export function ConceptLesson({ m }: { m: Module }) {
  const { mod, updateMod } = useProgress();
  const C = m.concepts || [];
  const p = mod(m.id);
  const ci = Math.min(p.ci || 0, C.length - 1);
  const read = new Set(p.read || []);
  const c = C[ci];

  // mark the open concept as read
  useEffect(() => {
    updateMod(m.id, (q) => {
      const r = new Set(q.read || []);
      if (r.has(ci) && q.ci === ci) return q;
      r.add(ci);
      return { ...q, ci, read: Array.from(r), lesson: r.size >= C.length || q.lesson };
    });
  }, [m.id, ci, C.length, updateMod]);

  const open = (j: number) => {
    updateMod(m.id, (q) => ({ ...q, ci: j }));
    document.querySelector('.ppai .pp-cnav')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!c) return null;
  return (
    <>
      {m.intro && ci === 0 && <p className="pp-cintro">{m.intro}</p>}
      <div className="pp-cnav" role="tablist" aria-label="Concepts">
        {C.map((x, j) => (
          <button
            key={j}
            type="button"
            role="tab"
            aria-selected={j === ci}
            className={'cn' + (read.has(j) ? ' done' : '')}
            onClick={() => open(j)}
          >
            <span className="cnn">{read.has(j) && j !== ci ? <Icon name="check" /> : j + 1}</span>
            {x.t}
          </button>
        ))}
      </div>
      <div className={'pp-cgrid' + (c.ex ? '' : ' one')}>
        <div className="pp-card pp-cread">
          <span className="pp-lbl">
            Concept {ci + 1} of {C.length} · {read.size} read
          </span>
          <h2>{c.t}</h2>
          <div className="pp-ltext">
            {c.p.map((x, i) => (
              <p key={i}>{x}</p>
            ))}
          </div>
          <div className="pp-kbox">
            <b>Remember</b>
            <ul className="pp-ticks">
              {c.pts.map((x, i) => (
                <li key={i}>
                  <Icon name="check" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="pp-ctas">
            {ci > 0 && (
              <button type="button" className="pp-btn ghost" onClick={() => open(ci - 1)}>
                Previous
              </button>
            )}
            {ci < C.length - 1 ? (
              <button type="button" className="pp-btn gold" onClick={() => open(ci + 1)}>
                Next concept: {C[ci + 1].t} <Icon name="arrow" />
              </button>
            ) : (
              <NextButton to="notes" label="Revision notes" />
            )}
          </div>
        </div>
        {c.ex && (
          <div className="pp-card pp-cex">
            <span className="pp-lbl">See it on the board</span>
            <h3>{c.ex.title}</h3>
            <ExamplePlayer ex={c.ex} />
          </div>
        )}
      </div>
    </>
  );
}
