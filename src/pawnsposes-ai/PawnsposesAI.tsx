'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { NavCtx } from './lib/nav';
import type { Links, NavApi, NavState, Step, View } from './lib/nav';
import { ProgressProvider } from './lib/progress';
import { engine } from './lib/engine';
import { Icon } from './components/ui';
import type { ProgressState } from './types';
import { PathView } from './views/PathView';
import { ModuleView } from './views/module/ModuleView';

export interface PawnsposesAIProps {
  /** Screen to open first. Default: the level chooser. */
  initialView?: View;
  /** Module to open when initialView is "module", e.g. "l2m1". */
  initialModule?: string;
  /** Optional links shown inside the feature. */
  links?: Links;
  /** Keep the current screen in the URL hash (#ai/module/l2m1/practice) so refresh and the back button work. */
  syncHash?: boolean;
  /** Starting progress, e.g. from your own backend. Default: what's saved in this browser. */
  initialProgress?: ProgressState;
  /** Called after every progress change, e.g. to save it to your backend. */
  onProgressChange?: (progress: ProgressState) => void;
  /** Where Stockfish is loaded from. */
  engineUrl?: string;
  className?: string;
}

const STEPS: Step[] = ['lesson', 'examples', 'notes', 'practice', 'check'];

function fromHash(): Partial<NavState> | null {
  if (typeof window === 'undefined') return null;
  const h = window.location.hash.replace(/^#/, '').split('/');
  if (h[0] !== 'ai') return { view: 'path', level: 0 };
  if (h[1] === 'module' && h[2]) {
    return { view: 'module', mod: h[2], step: STEPS.includes(h[3] as Step) ? (h[3] as Step) : 'lesson' };
  }
  const level = Number(h[2]);
  return { view: 'path', level: level >= 1 && level <= 4 ? level : 0 };
}

const toHash = (s: NavState) =>
  s.view === 'module' ? `#ai/module/${s.mod}/${s.step}` : '#ai/path' + (s.level ? `/${s.level}` : '');

function Shell({ initialView, initialModule, links, syncHash, className }: PawnsposesAIProps) {
  const [nav, setNav] = useState<NavState>({ view: initialView || 'path', mod: initialModule || 'l1m1', step: 'lesson', level: 0 });

  // Read the hash after mount so server and client render the same HTML first.
  useEffect(() => {
    if (!syncHash) return;
    const onHash = () => {
      const x = fromHash();
      if (x) setNav((s) => ({ ...s, ...x }));
    };
    onHash();
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onHash);
    };
  }, [syncHash]);

  const go = useCallback(
    (to: Partial<NavState>) =>
      setNav((s) => {
        const n = { ...s, ...to };
        if (syncHash && typeof window !== 'undefined') {
          const h = toHash(n);
          // Moving between tabs of one topic replaces the entry, so Back closes the topic.
          const replace = s.view === 'module' && n.view === 'module';
          if (window.location.hash !== h) window.history[replace ? 'replaceState' : 'pushState'](null, '', h);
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

  const open = nav.view === 'module';

  // A new screen starts at the top; an open topic keeps the page behind it still.
  useEffect(() => {
    if (!open) window.scrollTo(0, 0);
  }, [open, nav.level]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <NavCtx.Provider value={api}>
      <div className={'ppai' + (className ? ' ' + className : '')}>
        <main>
          <PathView />
        </main>
        {!open && !!nav.level && links?.book && (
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
        {open && (
          <div className="pp-full" role="dialog" aria-modal="true" aria-label="Topic">
            <div className="pp-full-inner">
              <ModuleView />
            </div>
          </div>
        )}
      </div>
    </NavCtx.Provider>
  );
}

/** Pawnsposes learning path: pick a level, pick a topic, learn it full screen. */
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
