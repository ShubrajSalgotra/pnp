import { useEffect, useRef } from 'react';
import { ALL_MODULES, useNav } from '../../lib/nav';
import type { Step } from '../../lib/nav';
import { useProgress } from '../../lib/progress';
import { Icon } from '../../components/ui';
import type { Module, ModuleProgress } from '../../types';
import { Lesson } from './Lesson';
import { Examples } from './Examples';
import { Notes } from './Notes';
import { Practice } from './Practice';
import { Checkpoint } from './Checkpoint';
import { useTopic } from '../../lib/topic';
import { ReaderBar } from '../../components/ReaderBar';
import { PlayWorld } from '../../../learn-play/PlayWorld';
import { WorldNotes } from '../../../learn-play/WorldNotes';
import { WorldCheck } from '../../../learn-play/WorldCheck';
import { TOPICS } from '../../../learn-play/topics';
import { PlayProvider } from '../../../learn-play/context';
import { usePlayTopic } from '../../../learn-play/usePlayTopic';

const STEPS: [Step, string, string][] = [
  ['lesson', 'Lesson', 'book'],
  ['examples', 'Examples', 'play'],
  ['notes', 'Notes', 'notes'],
  ['practice', 'Practice', 'puzzle'],
  ['check', 'Checkpoint', 'target'],
];

/** Topics taught as games: stations to play, then notes and a checkpoint. */
/** Levels 2 to 4: the same game, built from the topic's own content. */
const isGrown = (id: string) => Number(id[1]) >= 2;
const isPlay = (id: string) => id in TOPICS || isGrown(id);
const PLAY_STEPS: [Step, string, string][] = [
  ['lesson', 'Play', 'play'],
  ['notes', 'Notes', 'notes'],
  ['check', 'Checkpoint', 'target'],
];

/** Play, then the notes to read, then the checkpoint. */
const GROWN_STEPS: [Step, string, string][] = [
  ['lesson', 'Play', 'play'],
  ['notes', 'Notes', 'notes'],
  ['check', 'Checkpoint', 'target'],
];

export function stepDone(m: Module, p: ModuleProgress): Partial<Record<Step, boolean>> {
  if (isGrown(m.id)) {
    // One station for the ideas, then a round for every six puzzles (see build-play.js).
    return { lesson: (p.stations || []).length >= m.parts, notes: !!p.notes, check: !!p.pass };
  }
  if (isPlay(m.id)) {
    return { lesson: (p.stations || []).length >= TOPICS[m.id].stations.length, notes: !!p.notes, check: !!p.pass };
  }
  return {
    lesson: (p.read || []).length >= m.parts,
    examples: !!p.examples,
    notes: !!p.notes,
    practice: (p.pzs || []).length >= m.practice,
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
  const { topic, failed, retry } = useTopic(m.id);
  const play = isPlay(m.id);
  const grown = isGrown(m.id);
  const { play: grownTopic, failed: grownFailed, retry: grownRetry } = usePlayTopic(m.id, grown);
  const playTopic = grown ? grownTopic : TOPICS[m.id];
  // An old link to a tab this topic no longer has opens the stations.
  const step: Step = play && (nav.step === 'examples' || nav.step === 'practice') ? 'lesson' : nav.step;
  const panel = useRef<HTMLDivElement>(null);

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

  return (
    <div className="pp-module">
      <header className="pp-mhead">
        <button type="button" className="pp-btn ghost sm" onClick={() => nav.go({ view: 'path', level: L.n })}>
          <Icon name="back" />
          All topics
        </button>
        <h1 title={`Topic ${k + 1} of ${L.mods.length}`}>{m.t}</h1>
        <div className="pp-tabs pp-msteps" role="tablist" aria-label="Topic steps">
          {(grown ? GROWN_STEPS : play ? PLAY_STEPS : STEPS).map(([id, lab, icn]) => (
            <button key={id} type="button" role="tab" aria-selected={step === id} onClick={() => nav.go({ step: id })}>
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
        {topic && !play && <ReaderBar key={`reader-${m.id}-${nav.step}`} target={panel} />}
      </header>
      <div className="pp-panel" key={m.id + nav.step} ref={panel}>
        {play ? (
          playTopic ? (
            <PlayProvider topic={playTopic}>
              {step === 'lesson' && <PlayWorld moduleId={m.id} />}
              {step === 'notes' && <WorldNotes moduleId={m.id} />}
              {step === 'check' && <WorldCheck moduleId={m.id} />}
            </PlayProvider>
          ) : (
            <div className="pp-card pp-pad">
              <p role="status">{grownFailed ? "This topic couldn't be loaded. Check your connection." : 'Loading the topic…'}</p>
              {grownFailed && (
                <button type="button" className="pp-btn gold" onClick={grownRetry}>
                  Try again
                </button>
              )}
            </div>
          )
        ) : !topic ? (
          <div className="pp-card pp-pad">
            <p role="status">{failed ? "This topic couldn't be loaded. Check your connection." : 'Loading the topic…'}</p>
            {failed && (
              <button type="button" className="pp-btn gold" onClick={retry}>
                Try again
              </button>
            )}
          </div>
        ) : (
          <>
            {nav.step === 'lesson' && <Lesson m={m} topic={topic} />}
            {nav.step === 'examples' && <Examples m={m} topic={topic} />}
            {nav.step === 'notes' && <Notes m={m} topic={topic} />}
            {nav.step === 'practice' && <Practice m={m} topic={topic} />}
            {nav.step === 'check' && <Checkpoint m={m} topic={topic} />}
          </>
        )}
      </div>
    </div>
  );
}
