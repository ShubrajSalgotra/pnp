import { Chess } from 'chess.js';
import type { Color, Dests, EngineScore } from '../types';

export const FILES = 'abcdefgh';

/** Legal destinations for every movable piece in a position. */
export function legalDests(fen: string): Dests {
  const d: Dests = {};
  try {
    for (const m of new Chess(fen).moves({ verbose: true })) {
      const list = d[m.from] || (d[m.from] = []);
      if (!list.includes(m.to)) list.push(m.to);
    }
  } catch {
    /* invalid position: no moves */
  }
  return d;
}

/** Find the full UCI move (adds queen promotion) for a from/to pair, or null if illegal. */
export function toUci(fen: string, from: string, to: string): { uci: string; san: string } | null {
  try {
    const m = new Chess(fen).moves({ verbose: true }).find((x) => x.from === from && x.to === to);
    if (!m) return null;
    return { uci: from + to + (m.promotion ? 'q' : ''), san: m.san };
  } catch {
    return null;
  }
}

export function sanOf(fen: string, uci: string): string {
  try {
    const m = new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
    return m ? m.san : uci;
  } catch {
    return uci;
  }
}

export function fenAfter(fen: string, uci: string): string {
  try {
    const c = new Chess(fen);
    c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
    return c.fen();
  } catch {
    return fen;
  }
}

export const sideToMove = (fen: string): Color => (fen.split(' ')[1] === 'b' ? 'b' : 'w');

export interface Ply {
  fen: string;
  after: string;
  uci: string;
  san: string;
  color: Color;
}

export interface ParsedGame {
  plies: Ply[];
  white: string;
  black: string;
}

/** Parse a PGN into plies. Returns null when the PGN can't be read. */
export function parseGame(pgn: string): ParsedGame | null {
  try {
    const c = new Chess();
    c.loadPgn(pgn, { strict: false });
    const h = c.getHeaders();
    const hist = c.history({ verbose: true });
    if (!hist.length) return null;
    const s = new Chess(h.FEN || undefined);
    const plies = hist.map((m) => {
      const fen = s.fen();
      s.move({ from: m.from, to: m.to, promotion: m.promotion });
      return { fen, after: s.fen(), uci: m.from + m.to + (m.promotion || ''), san: m.san, color: m.color };
    });
    return { plies, white: h.White || 'White', black: h.Black || 'Black' };
  } catch {
    return null;
  }
}

/** Move number label, e.g. "12" or "12…". */
export const moveNo = (p: Ply): string => `${p.fen.split(' ')[5]}${p.color === 'w' ? '' : '…'}`;

/** Engine score as a single number (centipawns, mate as a big value). */
export const scoreVal = (s: EngineScore): number =>
  s.mate != null ? (s.mate > 0 ? 100000 - s.mate * 100 : -100000 - s.mate * 100) : s.cp;

export const fmtScore = (s: EngineScore): string =>
  s.mate != null
    ? s.mate > 0
      ? `mate in ${s.mate}`
      : `mated in ${-s.mate}`
    : (s.cp >= 0 ? '+' : '−') + (Math.abs(s.cp) / 100).toFixed(1);
