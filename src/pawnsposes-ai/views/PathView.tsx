import type { CSSProperties } from 'react';
import { LEVELS } from '../data/levels';
import { ALL_MODULES, useNav } from '../lib/nav';
import type { Step } from '../lib/nav';
import { useProgress } from '../lib/progress';
import { Icon, ProgressBar } from '../components/ui';
import { stepDone } from './module/ModuleView';
import { TopicArt } from '../components/TopicArt';
import { PawnsposesPiece, type PieceCode } from '../../components/chess/PawnsposesPiece';
import type { Module, ModuleProgress } from '../types';

/** Each level has its own piece and colour. */
const THEME: Record<number, { piece: PieceCode; from: string; to: string; ink: string; who: string }> = {
  1: { piece: 'wp', from: '#2f8a5b', to: '#123826', ink: '#123826', who: 'New to chess, or rated under 900' },
  2: { piece: 'wn', from: '#3f84b5', to: '#173a5c', ink: '#173a5c', who: 'Knows the rules, rated about 900 to 1400' },
  3: { piece: 'wr', from: '#8a68b8', to: '#3b2466', ink: '#3b2466', who: 'Plays tournaments, rated about 1400 to 1900' },
  4: { piece: 'wk', from: '#d79b1e', to: '#7a4a08', ink: '#6b4207', who: 'Competitive players, rated 1900 and above' },
};

const STEP_NAMES: Record<Step, string> = {
  lesson: 'Lesson',
  examples: 'Examples',
  notes: 'Notes',
  practice: 'Practice',
  check: 'Quiz',
};

/** How much of a topic is finished, 0 to 100. */
function percent(m: Module, p: ModuleProgress | undefined): number {
  if (!p) return 0;
  if (p.pass) return 100;
  const done = Object.values(stepDone(m, p)).filter(Boolean).length;
  return Math.max(Object.keys(p).length ? 8 : 0, done * 20);
}

const themeStyle = (n: number) =>
  ({
    '--lv-from': THEME[n].from,
    '--lv-to': THEME[n].to,
    '--pnp-white': '#fffdf5',
    '--pnp-black': THEME[n].ink,
    '--pnp-ink': THEME[n].ink,
  }) as CSSProperties;

/** The strip at the top: overall progress, and where the student stopped. */
function Tracker() {
  const { progress, mod } = useProgress();
  const nav = useNav();
  const done = ALL_MODULES.filter((m) => progress.mods[m.id]?.pass).length;
  const last = progress.last;
  const current = ALL_MODULES.find((m) => m.id === last?.mod);
  const target = current && !mod(current.id).pass ? current : ALL_MODULES.find((m) => !mod(m.id).pass);
  const step: Step = target && target.id === last?.mod ? last.step : 'lesson';

  return (
    <div className="pp-tracker">
      <div className="pp-tracker-count">
        <span>
          <b>{done}</b> of {ALL_MODULES.length} topics done
        </span>
        <ProgressBar value={(done / ALL_MODULES.length) * 100} />
      </div>
      {target && (
        <button type="button" className="pp-tracker-go" onClick={() => nav.openModule(target.id, step)}>
          <span>
            <small>{last ? 'Continue where you stopped' : 'Start here'}</small>
            <b>
              {target.t}
              {last && target.id === last.mod ? ` · ${STEP_NAMES[last.step]}` : ''}
            </b>
          </span>
          <Icon name="arrow" />
        </button>
      )}
    </div>
  );
}

export function PathView() {
  const { progress, mod } = useProgress();
  const nav = useNav();
  const L = nav.level ? LEVELS[nav.level - 1] : null;

  if (!L) {
    return (
      <div className="pp-home">
        <div className="pp-home-top">
          <div>
            <h1>Pick your level</h1>
            <p>Choose one to see its topics.</p>
          </div>
          <Tracker />
        </div>
        <div className="pp-lvgrid">
          {LEVELS.map((lv) => {
            const done = lv.mods.filter((m) => progress.mods[m.id]?.pass).length;
            return (
              <button type="button" key={lv.n} className="pp-lvbox" style={themeStyle(lv.n)} onClick={() => nav.go({ level: lv.n })}>
                <span className="pp-lvbox-art" aria-hidden="true">
                  <PawnsposesPiece piece={THEME[lv.n].piece} className="pp-lvbox-piece" />
                </span>
                <span className="pp-lvbox-no">Level {lv.n}</span>
                <b>{lv.name}</b>
                <small>{THEME[lv.n].who}</small>
                <span className="pp-lvbox-foot">
                  <span>
                    {done} of {lv.mods.length} done
                  </span>
                  <Icon name="arrow" />
                </span>
                <span className="pp-lvbox-bar">
                  <i style={{ width: `${(done / lv.mods.length) * 100}%` }} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="pp-home" style={themeStyle(L.n)}>
      <button type="button" className="pp-btn ghost sm" onClick={() => nav.go({ level: 0 })}>
        <Icon name="back" />
        All levels
      </button>
      <div className="pp-home-top">
        <div>
          <h1>
            Level {L.n}: {L.name}
          </h1>
          <p>{L.goal}</p>
        </div>
        <Tracker />
      </div>
      <div className="pp-topics">
        {L.mods.map((m, j) => {
          const value = percent(m, progress.mods[m.id]);
          const resume = mod(m.id).at || 'lesson';
          return (
            <button type="button" key={m.id} className="pp-topic" onClick={() => nav.openModule(m.id, resume)}>
              <span className="pp-topic-art" aria-hidden="true">
                <span className="pp-topic-no">{j + 1}</span>
                <TopicArt id={m.id} />
              </span>
              <span className="pp-topic-body">
                <b>{m.t}</b>
                <small>{m.s}</small>
                <span className="pp-topic-state">
                  {value === 100 ? 'Completed' : value ? `In progress · ${value}%` : 'Not started'}
                </span>
                <span className="pp-topic-bar">
                  <i style={{ width: `${value}%` }} />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
