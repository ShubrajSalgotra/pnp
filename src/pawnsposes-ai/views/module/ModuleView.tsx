import { useEffect } from 'react';
import { ALL_MODULES, useNav } from '../../lib/nav';
import type { Step } from '../../lib/nav';
import { useProgress } from '../../lib/progress';
import { CRITICAL } from '../../data/critical';
import { Icon } from '../../components/ui';
import type { Module, ModuleProgress } from '../../types';
import { ConceptLesson, SimpleLesson } from './Lesson';
import { Examples } from './Examples';
import { Notes } from './Notes';
import { Practice } from './Practice';
import { Checkpoint } from './Checkpoint';
import { NextButton } from './shared';

const STEPS: [Step, string, string][] = [
  ['lesson', 'Lesson', 'book'],
  ['examples', 'Examples', 'play'],
  ['notes', 'Notes', 'notes'],
  ['practice', 'Practice', 'puzzle'],
  ['check', 'Checkpoint', 'target'],
];

export function stepDone(m: Module, p: ModuleProgress): Record<Step, boolean> {
  return {
    lesson: m.concepts ? (p.read || []).length >= m.concepts.length : !!p.lesson,
    examples: !!p.examples,
    notes: !!p.notes,
    practice: m.drill
      ? Object.keys(p.dr || {}).length >= m.drill.length
      : m.pz
        ? (p.pz || 0) >= m.pz.length
        : !!p.prac,
    check: !!p.pass,
  };
}

export function ModuleView() {
  const nav = useNav();
  const { mod, update } = useProgress();
  const gk = Math.max(0, ALL_MODULES.findIndex((x) => x.id === nav.mod));
  const m = ALL_MODULES[gk];
  const L = m.level;
  const k = L.mods.findIndex((x) => x.id === m.id);
  const p = mod(m.id);
  const done = stepDone(m, p);

  useEffect(() => {
    document.querySelector('.ppai .pp-full')?.scrollTo(0, 0);
  }, [m.id, nav.step]);

  // Remember the spot, so the student can carry on next time.
  useEffect(() => {
    update((s) => ({
      ...s,
      last: { mod: m.id, step: nav.step },
      mods: { ...s.mods, [m.id]: { ...(s.mods[m.id] || {}), at: nav.step } },
    }));
  }, [m.id, nav.step, update]);

  const hasPractice = !!m.drill || !!m.pz || (CRITICAL[m.id] || []).length > 0;

  return (
    <div className="pp-module">
      <header className="pp-mhead">
        <button type="button" className="pp-btn ghost sm" onClick={() => nav.go({ view: 'path', level: L.n })}>
          <Icon name="back" />
          All topics
        </button>
        <h1 title={`Topic ${k + 1} of ${L.mods.length}`}>{m.t}</h1>
        <div className="pp-tabs pp-msteps" role="tablist" aria-label="Topic steps">
          {STEPS.map(([id, lab, icn]) => (
            <button key={id} type="button" role="tab" aria-selected={nav.step === id} onClick={() => nav.go({ step: id })}>
              {done[id] ? (
                <span className="okdot">
                  <Icon name="check" />
                </span>
              ) : (
                <Icon name={icn} />
              )}
              {lab}
            </button>
          ))}
        </div>
      </header>
      <div className="pp-panel" key={m.id + nav.step}>
        {nav.step === 'lesson' && (m.concepts ? <ConceptLesson m={m} /> : <SimpleLesson m={m} />)}
        {nav.step === 'examples' && <Examples m={m} />}
        {nav.step === 'notes' && <Notes m={m} />}
        {nav.step === 'practice' &&
          (hasPractice ? (
            <Practice m={m} />
          ) : (
            <div className="pp-card pp-pad">
              <p>Practice for this module is coming soon.</p>
              <div className="pp-ctas">
                <NextButton to="check" label="Take the checkpoint" />
              </div>
            </div>
          ))}
        {nav.step === 'check' && <Checkpoint m={m} />}
      </div>
    </div>
  );
}
