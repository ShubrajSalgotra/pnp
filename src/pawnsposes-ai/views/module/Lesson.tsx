import { useEffect } from 'react';
import { useProgress } from '../../lib/progress';
import { ExamplePlayer } from '../../components/ExamplePlayer';
import { Icon } from '../../components/ui';
import type { Module } from '../../types';
import { NextButton, Switcher } from './shared';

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

  const open = (j: number) => updateMod(m.id, (q) => ({ ...q, ci: j }));

  if (!c) return null;

  const heading = (
    <div className="pp-exhead">
      <h2 className="pp-extitle">{c.t}</h2>
      <Switcher label="Part" index={ci} total={C.length} onChange={open} />
    </div>
  );
  const reading = (
    <>
      <div className="pp-ltext">
        {m.intro && ci === 0 && <p>{m.intro}</p>}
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
        {ci < C.length - 1 ? (
          <button type="button" className="pp-btn gold" onClick={() => open(ci + 1)}>
            Next <Icon name="arrow" />
          </button>
        ) : (
          <NextButton to="notes" label="Revision notes" />
        )}
      </div>
    </>
  );

  return c.ex ? (
    <ExamplePlayer key={ci} ex={c.ex} top={heading} bottom={reading} />
  ) : (
    <div className="pp-card pp-pad pp-readonly">
      {heading}
      {reading}
    </div>
  );
}
