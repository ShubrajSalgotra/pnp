import { LEVELS } from '../data/levels';
import { ALL_MODULES, useNav } from '../lib/nav';
import { useProgress } from '../lib/progress';
import { Icon, ProgressBar } from '../components/ui';
import type { ModuleProgress } from '../types';

export const isDone = (p?: ModuleProgress) => !!p?.pass;
export const isStarted = (p?: ModuleProgress) => !!p && Object.keys(p).length > 0;

const AI_TOOLS: Record<number, [string, 'mypuzzles' | 'repertoire'][]> = {
  1: [['Reinforcement puzzles', 'mypuzzles']],
  2: [['Puzzles from my weaknesses', 'mypuzzles']],
  3: [['Repertoire check', 'repertoire'], ['Puzzles from my games', 'mypuzzles']],
  4: [['Repertoire gaps', 'repertoire'], ['Puzzles from my games', 'mypuzzles']],
};

export function PathView() {
  const { progress, mod } = useProgress();
  const nav = useNav();
  const done = ALL_MODULES.filter((m) => isDone(progress.mods[m.id])).length;
  const next = ALL_MODULES.find((m) => !isDone(progress.mods[m.id]));
  const place = progress.place;

  return (
    <div className="pp-path">
      <div className="pp-card pp-pathbar">
        <div>
          <span className="pp-lbl">Your progress</span>
          <h3>{done ? `${done} of ${ALL_MODULES.length} modules complete` : 'Start anywhere. Level 1, Module 1 is a great first step.'}</h3>
          <ProgressBar value={(done / ALL_MODULES.length) * 100} />
        </div>
        <div className="pp-ctas">
          {next && (
            <button type="button" className="pp-btn gold" onClick={() => nav.openModule(next.id)}>
              {done || isStarted(mod(next.id)) ? 'Continue' : 'Start'}: {next.t} <Icon name="arrow" />
            </button>
          )}
          <button type="button" className="pp-btn ghost" onClick={() => nav.go({ view: 'placement' })}>
            {place ? `Placed at Level ${place.lv} · retake` : 'Take the placement test'}
          </button>
        </div>
      </div>

      {LEVELS.map((L) => {
        const dn = L.mods.filter((m) => isDone(progress.mods[m.id])).length;
        const all = dn === L.mods.length;
        return (
          <section className="pp-level" key={L.n} aria-labelledby={`pp-lv-${L.n}`}>
            <div className="pp-lvhead">
              <div>
                <span className="pp-lbl">Level {L.n}</span>
                <h2 id={`pp-lv-${L.n}`}>
                  {L.name}
                  {place?.lv === L.n && <span className="pp-tag y">Your level</span>}
                </h2>
                <p className="pp-muted">{L.goal}</p>
              </div>
              <span className={'pp-tag' + (all ? ' g' : '')}>
                {dn} of {L.mods.length} done
              </span>
            </div>
            <div className="pp-nodes">
              {L.mods.map((m, j) => {
                const p = progress.mods[m.id];
                const st = isDone(p) ? 'done' : m.id === next?.id ? 'next' : isStarted(p) ? 'started' : 'open';
                return (
                  <button type="button" key={m.id} className={'pp-node ' + st} onClick={() => nav.openModule(m.id)}>
                    <span className="nn">{st === 'done' ? <Icon name="check" /> : j + 1}</span>
                    <b>{m.t}</b>
                    <small>{m.s}</small>
                    {st === 'next' && <span className="pp-tag y">Up next</span>}
                    {st === 'done' && <span className="pp-tag g">Complete</span>}
                  </button>
                );
              })}
            </div>
            <div className="pp-airole">
              <Icon name="bulb" />
              <span>
                <b>AI role:</b> {L.ai}
              </span>
              <span className="pp-chips">
                {AI_TOOLS[L.n].map(([t, v]) => (
                  <button type="button" key={t} className="pp-chip" onClick={() => nav.go({ view: v })}>
                    {t}
                  </button>
                ))}
              </span>
            </div>
          </section>
        );
      })}
    </div>
  );
}
