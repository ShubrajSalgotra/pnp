import { useState } from 'react';
import type { ReactNode } from 'react';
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

/** Who each level suits, using the same rating bands as the placement test. */
const WHO: Record<number, string> = {
  1: 'New to chess, or rated under 900',
  2: 'Knows the rules, rated about 900 to 1400',
  3: 'Plays tournaments, rated about 1400 to 1900',
  4: 'Competitive players, rated 1900 and above',
};

const MODULE_STEPS = ['Lesson', 'Examples', 'Notes', 'Practice', 'Quiz'];

export function PathView({ hero }: { hero: ReactNode }) {
  const { progress, mod } = useProgress();
  const nav = useNav();
  const done = ALL_MODULES.filter((m) => isDone(progress.mods[m.id])).length;
  const next = ALL_MODULES.find((m) => !isDone(progress.mods[m.id]));
  const place = progress.place;
  const [picked, setPicked] = useState<number | null>(null);
  const level = picked ?? next?.level.n ?? place?.lv ?? 1;
  const L = LEVELS[level - 1];

  return (
    <div className="pp-path">
      <div className="pp-pathtop">
      {hero}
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
            {place ? `Placed at Level ${place.lv} · retake` : 'Not sure? Take the placement test'}
          </button>
        </div>
      </div>
      </div>

      <h2 className="pp-stephead">
        <span className="pp-stepno">1</span> Pick your level
      </h2>
      <div className="pp-levels" role="group" aria-label="Levels">
        {LEVELS.map((lv) => {
          const dn = lv.mods.filter((m) => isDone(progress.mods[m.id])).length;
          return (
            <button
              type="button"
              key={lv.n}
              className={'pp-lvcard' + (lv.n === level ? ' on' : '')}
              aria-pressed={lv.n === level}
              onClick={() => setPicked(lv.n)}
            >
              <span className="pp-lvno">Level {lv.n}</span>
              <b>{lv.name}</b>
              <small>{WHO[lv.n]}</small>
              <span className="pp-lvmeta">
                {dn} of {lv.mods.length} done
                {place?.lv === lv.n && <span className="pp-tag y">Your level</span>}
              </span>
              <ProgressBar value={(dn / lv.mods.length) * 100} />
            </button>
          );
        })}
      </div>

      <h2 className="pp-stephead">
        <span className="pp-stepno">2</span> Follow the steps, one by one
      </h2>
      <section className="pp-lvpanel" aria-labelledby="pp-lvtitle">
        <div className="pp-lvintro">
          <span className="pp-lbl">
            Level {L.n} · {WHO[L.n]}
          </span>
          <h3 id="pp-lvtitle">{L.name}</h3>
          <p>{L.goal}</p>
          <p className="pp-lvhow">
            Each module has a <b>lesson</b>, <b>board examples</b>, <b>notes</b>, <b>practice puzzles</b> and a short <b>quiz</b>. Pass the quiz to finish the module.
          </p>
        </div>

        <ol className="pp-road">
          {L.mods.map((m, j) => {
            const p = progress.mods[m.id];
            const st = isDone(p) ? 'done' : m.id === next?.id ? 'next' : isStarted(p) ? 'started' : 'open';
            return (
              <li key={m.id} className={'pp-rstep ' + st}>
                <span className="pp-rnum">{st === 'done' ? <Icon name="check" /> : j + 1}</span>
                <button type="button" className="pp-rcard" onClick={() => nav.openModule(m.id)}>
                  <span className="pp-rtext">
                    <b>{m.t}</b>
                    <small>{m.s}</small>
                    <span className="pp-rchips">
                      {MODULE_STEPS.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </span>
                  </span>
                  <span className={'pp-rgo' + (st === 'done' ? ' g' : '')}>
                    {st === 'done' ? 'Complete' : st === 'started' ? 'Continue' : st === 'next' ? 'Start here' : 'Open'}
                    <Icon name="arrow" />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="pp-airole">
          <Icon name="bulb" />
          <span>
            <b>Extra help at this level:</b> {L.ai}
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
    </div>
  );
}
