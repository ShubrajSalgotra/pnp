export type Color = 'w' | 'b';
export type Square = string;
/** Legal destinations for each square that has a movable piece. */
export type Dests = Record<Square, Square[]>;

export interface ExampleMove {
  uci: string;
  san: string;
  /** Position after this move. */
  fen: string;
}

export interface Example {
  title: string;
  /** Starting position. */
  fen: string;
  side: Color;
  moves: ExampleMove[];
  /** One note per move (may be shorter than moves). */
  notes: string[];
  intro?: string;
  /** Index into GAMES when the example is a master game. */
  gi?: number;
}

export interface Concept {
  t: string;
  p: string[];
  pts: string[];
  notes: string[];
  ex?: Example;
}

/** [question, options, correct index, explanation?] */
export type QuizQuestion = [string, string[], number, string?];

export interface DrillPuzzle {
  k: 'pz' | 'cpz';
  c: number;
  key: string;
  t: string;
}
export interface DrillSquare {
  k: 'sq';
  c: number;
  q: string;
  fen: string;
  ans: Square[];
  need?: number;
  why: string;
  hint?: string;
}
export interface DrillChoice {
  k: 'mc';
  c: number;
  q: string;
  opts: string[];
  a: number;
  why: string;
  fen?: string;
}
export interface DrillForm {
  k: 'form';
  c: number;
  q: string;
  fields: string[];
}
export type Drill = DrillPuzzle | DrillSquare | DrillChoice | DrillForm;

export interface Module {
  id: string;
  t: string;
  s: string;
  key: string[];
  notes: string[];
  quiz: QuizQuestion[];
  ex: Example[];
  lesson?: string[];
  intro?: string;
  concepts?: Concept[];
  drill?: Drill[];
  /** [puzzle key, prompt] */
  pz?: [string, string][];
  /** [puzzle key, prompt] for the checkpoint position. */
  qpos?: [string, string];
}

export interface Level {
  n: number;
  name: string;
  goal: string;
  ai: string;
  mods: Module[];
}

export interface PuzzleStep {
  fen: string;
  legal: Dests;
  /** Accepted moves in UCI. The first is the main answer. */
  accept: string[];
  /** Opponent reply in UCI, when the puzzle continues. */
  reply?: string;
  /** Position after a promotion, before the reply. */
  midFen?: string;
}

export interface CriticalMoment {
  gi: number;
  ply: number;
  fen: string;
  uci: string;
  san: string;
  /** Engine's top moves with scores (centipawns, side to move). */
  pv: { u: string; s: number }[];
  /** The next plies of the game from this position. */
  next: { fen: string; uci: string }[];
}

export interface GameInfo {
  w: string;
  b: string;
  yr: string | number;
  res: string;
}

export type EngineScore = { cp: number; mate?: undefined } | { mate: number; cp?: undefined };

export interface EngineResult {
  score: EngineScore;
  best: string;
}

export type Platform = 'chesscom' | 'lichess';

/** Saved progress for one module. */
export interface ModuleProgress {
  /** Step the student was last on. */
  at?: 'lesson' | 'examples' | 'notes' | 'practice' | 'check';
  lesson?: boolean;
  read?: number[];
  ci?: number;
  examples?: boolean;
  notes?: boolean;
  prac?: boolean;
  pz?: number;
  pzs?: number[];
  dr?: Record<number, 1>;
  cm?: Record<number, number>;
  form?: Record<number, string>;
  pass?: boolean;
}

export interface Placement {
  lv: number;
  score: number;
  rating: number | null;
  date: number;
}

export interface ProgressState {
  /** Where the student stopped, for the "continue" button. */
  last?: { mod: string; step: 'lesson' | 'examples' | 'notes' | 'practice' | 'check' };
  mods: Record<string, ModuleProgress>;
  place?: Placement;
  coins: number;
}

export interface MyPuzzle {
  fen: string;
  best: string;
  bs: EngineScore;
  played: string;
  psan: string;
  ps: EngineScore;
  label: string;
  mv: string;
  solved?: boolean;
}
