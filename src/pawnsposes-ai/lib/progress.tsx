'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { ModuleProgress, MyPuzzle, ProgressState } from '../types';

const KEY = 'ppai_progress';
const PZ_KEY = 'ppai_mypuzzles';

export function load<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const v = window.localStorage.getItem(key);
    return v == null ? fallback : (JSON.parse(v) as T);
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked: progress just isn't kept */
  }
}

const EMPTY: ProgressState = { mods: {}, coins: 0 };

interface ProgressApi {
  progress: ProgressState;
  /** Progress for one module (empty object if none yet). */
  mod: (id: string) => ModuleProgress;
  /** Update one module's progress. */
  updateMod: (id: string, fn: (p: ModuleProgress) => ModuleProgress) => void;
  update: (fn: (s: ProgressState) => ProgressState) => void;
  addCoins: (n: number) => void;
  myPuzzles: MyPuzzle[];
  setMyPuzzles: (list: MyPuzzle[]) => void;
  reset: () => void;
}

const Ctx = createContext<ProgressApi | null>(null);

export interface ProgressProviderProps {
  children: ReactNode;
  /** Called after every change, e.g. to sync progress to your own backend. */
  onChange?: (state: ProgressState) => void;
  /** Starting progress, e.g. loaded from your backend. Overrides what's saved in the browser. */
  initial?: ProgressState;
}

export function ProgressProvider({ children, onChange, initial }: ProgressProviderProps) {
  const [progress, setProgress] = useState<ProgressState>(EMPTY);
  const [myPuzzles, setMyPz] = useState<MyPuzzle[]>([]);
  const loaded = useRef(false);

  // Read storage after mount so server rendering (Next.js) matches the first client render.
  useEffect(() => {
    setProgress(initial || load<ProgressState>(KEY, EMPTY));
    setMyPz(load<MyPuzzle[]>(PZ_KEY, []));
    loaded.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (!loaded.current) return;
    save(KEY, progress);
    onChangeRef.current?.(progress);
  }, [progress]);

  const update = useCallback((fn: (s: ProgressState) => ProgressState) => setProgress((s) => fn(s)), []);
  const updateMod = useCallback(
    (id: string, fn: (p: ModuleProgress) => ModuleProgress) =>
      setProgress((s) => ({ ...s, mods: { ...s.mods, [id]: fn(s.mods[id] || {}) } })),
    [],
  );
  const addCoins = useCallback((n: number) => setProgress((s) => ({ ...s, coins: (s.coins || 0) + n })), []);
  const setMyPuzzles = useCallback((list: MyPuzzle[]) => {
    setMyPz(list);
    save(PZ_KEY, list);
  }, []);
  const reset = useCallback(() => {
    setProgress(EMPTY);
    setMyPuzzles([]);
  }, [setMyPuzzles]);

  const api = useMemo<ProgressApi>(
    () => ({
      progress,
      mod: (id) => progress.mods[id] || {},
      updateMod,
      update,
      addCoins,
      myPuzzles,
      setMyPuzzles,
      reset,
    }),
    [progress, updateMod, update, addCoins, myPuzzles, setMyPuzzles, reset],
  );
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}

export function useProgress(): ProgressApi {
  const v = useContext(Ctx);
  if (!v) throw new Error('useProgress must be used inside <PawnsposesAI> or <ProgressProvider>.');
  return v;
}
