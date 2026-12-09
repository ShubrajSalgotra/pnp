import { createContext, useContext } from 'react';
import { LEVELS } from '../data/levels';
import type { Level, Module } from '../types';

export type View = 'path' | 'placement' | 'module' | 'mypuzzles' | 'repertoire';
export type Step = 'lesson' | 'examples' | 'notes' | 'practice' | 'check';

export interface NavState {
  view: View;
  mod: string;
  step: Step;
  /** Level whose topics are shown; 0 or missing shows the level chooser. */
  level?: number;
}

export interface Links {
  /** Where "Book a class" buttons go. Leave empty to hide them. */
  book?: string;
  /** WhatsApp number (digits only, with country code) for "Send to my coach". Leave empty to hide. */
  whatsapp?: string;
}

export interface NavApi extends NavState {
  go: (to: Partial<NavState>) => void;
  openModule: (id: string, step?: Step) => void;
  links: Links;
}

export const NavCtx = createContext<NavApi | null>(null);

export function useNav(): NavApi {
  const v = useContext(NavCtx);
  if (!v) throw new Error('useNav must be used inside <PawnsposesAI>.');
  return v;
}

export const ALL_MODULES: (Module & { level: Level })[] = LEVELS.flatMap((L) => L.mods.map((m) => ({ ...m, level: L })));

export const LEVEL_NAMES = ['', 'Beginner', 'Intermediate', 'Advanced', 'FIDE & Competitive'];

export const waLink = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
