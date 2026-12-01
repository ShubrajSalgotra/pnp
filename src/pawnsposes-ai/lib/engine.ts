import type { EngineResult, EngineScore } from '../types';

export type EngineState = 'off' | 'loading' | 'ready' | 'failed';

const DEFAULT_URL = 'https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js';
const DEFAULT_MS = 700;

interface Job {
  fen: string;
  move: string | null;
  ms: number;
  res: (r: EngineResult | null) => void;
  score?: EngineScore;
  pv?: string;
}

/**
 * A small queue around Stockfish running in a Web Worker.
 * One shared instance per page; it starts on first use.
 */
class Engine {
  private worker: Worker | null = null;
  private queue: Job[] = [];
  private cur: Job | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private listeners = new Set<(s: EngineState) => void>();
  state: EngineState = 'off';
  url = DEFAULT_URL;

  onState(fn: (s: EngineState) => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  private set(s: EngineState) {
    this.state = s;
    this.listeners.forEach((fn) => fn(s));
  }

  start(): void {
    if (this.worker || this.state === 'failed' || typeof window === 'undefined') return;
    try {
      // A blob worker lets us load Stockfish from a CDN without a same-origin file.
      // Resolve relative URLs (e.g. '/stockfish.js'): a blob worker has no base URL of its own.
      const src = new URL(this.url, window.location.href).href;
      const blob = new Blob([`importScripts(${JSON.stringify(src)});`], { type: 'text/javascript' });
      this.worker = new Worker(URL.createObjectURL(blob));
      this.set('loading');
      this.worker.onmessage = (e: MessageEvent) => this.line(String(e.data));
      this.worker.onerror = () => this.fail();
      this.worker.postMessage('uci');
      this.worker.postMessage('isready');
      this.timer = setTimeout(() => {
        if (this.state !== 'ready') this.fail();
      }, 25000);
    } catch {
      this.fail();
    }
  }

  private fail() {
    this.set('failed');
    this.queue.forEach((j) => j.res(null));
    this.queue = [];
    if (this.cur) {
      this.cur.res(null);
      this.cur = null;
    }
  }

  private line(l: string) {
    if (l.trim() === 'readyok' && this.state !== 'ready') {
      this.set('ready');
      clearTimeout(this.timer);
      this.next();
      return;
    }
    const c = this.cur;
    if (!c) return;
    if (l.startsWith('info') && l.includes(' score ') && !l.includes('bound')) {
      const m = l.match(/score (cp|mate) (-?\d+)/);
      const pv = l.match(/ pv (\S+)/);
      if (m) {
        c.score = m[1] === 'cp' ? { cp: +m[2] } : { mate: +m[2] };
        if (pv) c.pv = pv[1];
      }
    }
    if (l.startsWith('bestmove')) {
      const best = l.split(' ')[1] || c.pv || '';
      this.cur = null;
      c.res(c.score ? { score: c.score, best } : null);
      this.next();
    }
  }

  /** Evaluate a position. With `move`, only that move is searched. Resolves null if the engine can't run. */
  eval(fen: string, move: string | null = null, ms = DEFAULT_MS): Promise<EngineResult | null> {
    this.start();
    return new Promise((res) => {
      if (this.state === 'failed') return res(null);
      this.queue.push({ fen, move, ms, res });
      this.next();
    });
  }

  private next() {
    if (this.state !== 'ready' || this.cur || !this.queue.length || !this.worker) return;
    const j = (this.cur = this.queue.shift()!);
    this.worker.postMessage('position fen ' + j.fen);
    this.worker.postMessage('go movetime ' + j.ms + (j.move ? ' searchmoves ' + j.move : ''));
  }

  /** Drop queued jobs (the running one finishes). */
  clear(): void {
    this.queue.forEach((j) => j.res(null));
    this.queue = [];
  }
}

export const engine = new Engine();
