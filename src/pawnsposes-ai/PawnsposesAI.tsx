'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { NavCtx } from './lib/nav';
import type { Links, NavApi, NavState, Step, View } from './lib/nav';
import { ProgressProvider, useProgress } from './lib/progress';
import { engine } from './lib/engine';
import { Icon } from './components/ui';
import type { ProgressState } from './types';
import { PathView } from './views/PathView';
import { Placement } from './views/Placement';
import { ModuleView } from './views/module/ModuleView';
import { MyPuzzles } from './views/MyPuzzles';
import { Repertoire } from './views/Repertoire';

export interface PawnsposesAIProps {
  /** Screen to open first. Default: the learning path. */
  initialView?: View;
  /** Module to open when initialView is "module", e.g. "l2m1". */
  initialModule?: string;
  /** Optional links shown inside the feature. */
  links?: Links;
  /** Keep the current screen in the URL hash (#ai/module/l2m1/practice) so refresh and the back button work. Default: false. Leave it off if your site uses hash routing. */
  syncHash?: boolean;
  /** Starting progress, e.g. from your own backend. Default: what's saved in this browser. */
  initialProgress?: ProgressState;
  /** Called after every progress change, e.g. to save it to your backend. */
  onProgressChange?: (progress: ProgressState) => void;
  /** Where Stockfish is loaded from. Default: cdnjs (stockfish.js 10.0.2). */
  engineUrl?: string;
  className?: string;
}

const TABS: [View, string, string][] = [
  ['path', 'Learning path', 'map'],
  ['placement', 'Placement test', 'target'],
  ['mypuzzles', 'My puzzles', 'puzzle'],
  ['repertoire', 'Repertoire', 'search'],
];

const HEAD: Record<View, [string, string, string]> = {
  path: ['Learning path', 'From first move to ', 'FIDE events.'],
  placement: ['Placement test', 'Find your ', 'starting level.'],
  module: ['', '', ''],
  mypuzzles: ['Personalized puzzles', 'Your mistakes, ', 'turned into puzzles.'],
  repertoire: ['Repertoire', 'Your repertoire, ', 'gaps and all.'],
};
const SUBS: Partial<Record<View, string>> = {
  path: '4 levels and 18 modules. Each module has a lesson, board examples, revision notes, practice and a checkpoint.',
  placement: 'Five quick puzzles and, if you play online, your rating. The AI suggests the level to start at.',
  mypuzzles: 'The engine reads your recent games, finds the moves that cost you, and turns them into puzzles.',
  repertoire: 'See the openings you play, how you score in each, and the gaps to fix first.',
};

const STEPS: Step[] = ['lesson', 'examples', 'notes', 'practice', 'check'];
const VIEWS: View[] = ['path', 'placement', 'module', 'mypuzzles', 'repertoire'];

function fromHash(): Partial<NavState> | null {
  if (typeof window === 'undefined') return null;
  const h = window.location.hash.replace(/^#/, '').split('/');
  if (h[0] !== 'ai') return null;
  const view = VIEWS.includes(h[1] as View) ? (h[1] as View) : 'path';
  const out: Partial<NavState> = { view };
  if (view === 'module' && h[2]) out.mod = h[2];
  if (view === 'module' && STEPS.includes(h[3] as Step)) out.step = h[3] as Step;
  return out;
}
const toHash = (s: NavState) => '#ai/' + s.view + (s.view === 'module' ? `/${s.mod}/${s.step}` : '');

function Shell({ initialView, initialModule, links, syncHash, className }: PawnsposesAIProps) {
  const { progress } = useProgress();
  const [nav, setNav] = useState<NavState>({ view: initialView || 'path', mod: initialModule || 'l1m1', step: 'lesson' });

  // Read the hash after mount so server and client render the same HTML first.
  useEffect(() => {
    if (!syncHash) return;
    const h = fromHash();
    if (h) setNav((s) => ({ ...s, ...h }));
    const onHash = () => {
      const x = fromHash();
      if (x) setNav((s) => ({ ...s, ...x }));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [syncHash]);

  const go = useCallback(
    (to: Partial<NavState>) =>
      setNav((s) => {
        const n = { ...s, ...to };
        if (syncHash && typeof window !== 'undefined') {
          const h = toHash(n);
          if (window.location.hash !== h) window.history.pushState(null, '', h);
        }
        return n;
      }),
    [syncHash],
  );

  const api = useMemo<NavApi>(
    () => ({
      ...nav,
      go,
      openModule: (id, step = 'lesson') => go({ view: 'module', mod: id, step }),
      links: links || {},
    }),
    [nav, go, links],
  );

  const [lbl, h1a, h1b] = HEAD[nav.view];
  const hero = (
    <header className={'pp-hero' + (nav.view === 'path' ? ' roomy' : '')}>
      <span className="pp-lbl">{lbl}</span>
      <h1>
        {h1a}
        <span className="k">{h1b}</span>
      </h1>
      {SUBS[nav.view] && <p className="pp-sub">{SUBS[nav.view]}</p>}
    </header>
  );
  // These screens place the heading themselves, in the column beside the board.
  const ownHero = nav.view === 'module' || nav.view === 'path' || nav.view === 'placement' || nav.view === 'mypuzzles';
  return (
    <NavCtx.Provider value={api}>
      <div className={'ppai' + (className ? ' ' + className : '')}>
        <nav className="pp-topnav" aria-label="Learning sections">
          <div className="pp-tabs">
            {TABS.map(([v, t, icn]) => (
              <button
                key={v}
                type="button"
                aria-current={nav.view === v || (v === 'path' && nav.view === 'module') ? 'page' : undefined}
                onClick={() => go({ view: v })}
              >
                <Icon name={icn} />
                {t}
              </button>
            ))}
          </div>
          <span className="pp-coins" title="Coins earned in practice">
            <Icon name="coin" />
            {progress.coins || 0}
          </span>
        </nav>
        {!ownHero && hero}
        <main>
          {nav.view === 'path' && <PathView hero={hero} />}
          {nav.view === 'placement' && <Placement hero={hero} />}
          {nav.view === 'module' && <ModuleView />}
          {nav.view === 'mypuzzles' && <MyPuzzles hero={hero} />}
          {nav.view === 'repertoire' && <Repertoire />}
        </main>
        {links?.book && (
          <aside className="pp-card pp-bookbar">
            <div>
              <b>Learn faster with a coach</b>
              <p className="pp-muted">Live one-to-one classes that follow these same levels.</p>
            </div>
            <a className="pp-btn gold" href={links.book}>
              Book a free class <Icon name="arrow" />
            </a>
          </aside>
        )}
      </div>
    </NavCtx.Provider>
  );
}

/**
 * Pawnsposes AI: placement test, 4-level learning path, personalized puzzles from your games,
 * critical-moment training and a repertoire check. Drop it into any React page.
 */
export function PawnsposesAI(props: PawnsposesAIProps) {
  const { initialProgress, onProgressChange, engineUrl, syncHash = false } = props;
  if (engineUrl) engine.url = engineUrl;
  return (
    <ProgressProvider initial={initialProgress} onChange={onProgressChange}>
      <Shell {...props} syncHash={syncHash} />
    </ProgressProvider>
  );
}

export default PawnsposesAI;
