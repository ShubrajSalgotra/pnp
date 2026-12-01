import type { Color, Platform } from '../types';

export class FetchError extends Error {
  kind: 'notfound' | 'busy' | 'http' | 'network';
  constructor(kind: 'notfound' | 'busy' | 'http' | 'network') {
    super(kind);
    this.kind = kind;
  }
}

async function hit(url: string, init: RequestInit = {}): Promise<Response> {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), 15000);
  try {
    return await fetch(url, { ...init, signal: ac.signal });
  } catch {
    throw new FetchError('network');
  } finally {
    clearTimeout(t);
  }
}

async function check(r: Response): Promise<Response> {
  if (r.status === 404) throw new FetchError('notfound');
  if (r.status === 429) throw new FetchError('busy');
  if (!r.ok) throw new FetchError('http');
  return r;
}

const json = async <T>(url: string): Promise<T> => (await check(await hit(url))).json() as Promise<T>;
const text = async (url: string, accept: string): Promise<string> =>
  (await check(await hit(url, { headers: { Accept: accept } }))).text();

export const validUsername = (u: string): boolean => /^[\w-]{2,30}$/.test(u);

/* ---------- Raw PGN games (for My Puzzles) ---------- */

export interface RawGame {
  pgn: string;
  color: Color;
  label: string;
}

interface LichessPlayer {
  user?: { name: string };
  rating?: number;
}
interface LichessGame {
  variant: string;
  pgn?: string;
  moves?: string;
  speed?: string;
  status?: string;
  winner?: 'white' | 'black';
  createdAt: number;
  opening?: { name: string };
  players: { white: LichessPlayer; black: LichessPlayer };
}
interface ChesscomSide {
  username: string;
  rating: number;
  result: string;
}
interface ChesscomGame {
  rules: string;
  pgn?: string;
  eco?: string;
  time_class?: string;
  end_time: number;
  white: ChesscomSide;
  black: ChesscomSide;
}

const ndjson = <T>(t: string): T[] =>
  t
    .trim()
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l) as T);

async function chesscomGames(user: string, months: number, want: number): Promise<ChesscomGame[]> {
  const lu = user.toLowerCase();
  const arc = await json<{ archives?: string[] }>(`https://api.chess.com/pub/player/${encodeURIComponent(lu)}/games/archives`);
  const urls = (arc.archives || []).slice(-months).reverse();
  let all: ChesscomGame[] = [];
  for (const a of urls) {
    const m = await json<{ games?: ChesscomGame[] }>(a);
    all = all.concat((m.games || []).reverse().filter((g) => g.rules === 'chess'));
    if (all.length >= want) break;
  }
  return all;
}

export async function getRawGames(p: Platform, user: string, n: number): Promise<RawGame[]> {
  const lu = user.toLowerCase();
  if (p === 'lichess') {
    const t = await text(
      `https://lichess.org/api/games/user/${encodeURIComponent(user)}?max=${n}&pgnInJson=true&moves=true`,
      'application/x-ndjson',
    );
    return ndjson<LichessGame>(t)
      .filter((g) => g.variant === 'standard' && g.pgn)
      .map((g) => {
        const c: Color = (g.players.white.user?.name || '').toLowerCase() === lu ? 'w' : 'b';
        const opp = (c === 'w' ? g.players.black : g.players.white).user?.name || 'opponent';
        return { pgn: g.pgn as string, color: c, label: `vs ${opp}` };
      });
  }
  const all = (await chesscomGames(user, 2, n)).filter((g) => g.pgn);
  return all.slice(0, n).map((g) => {
    const c: Color = g.white.username.toLowerCase() === lu ? 'w' : 'b';
    return { pgn: g.pgn as string, color: c, label: `vs ${c === 'w' ? g.black.username : g.white.username}` };
  });
}

/* ---------- Game summaries (for Repertoire) ---------- */

export interface GameSummary {
  color: 'white' | 'black';
  res: 'w' | 'd' | 'l';
  opening: string;
}

const DRAWS = new Set(['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient']);

export async function getGameSummaries(p: Platform, user: string, n: number): Promise<GameSummary[]> {
  const lu = user.toLowerCase();
  if (p === 'lichess') {
    const t = await text(
      `https://lichess.org/api/games/user/${encodeURIComponent(user)}?max=${n}&opening=true&moves=false`,
      'application/x-ndjson',
    );
    return ndjson<LichessGame>(t)
      .filter((g) => g.variant === 'standard')
      .map((g) => {
        const color = (g.players.white.user?.name || '').toLowerCase() === lu ? 'white' : 'black';
        const res = !g.winner ? 'd' : g.winner === color ? 'w' : 'l';
        return { color, res, opening: (g.opening?.name || 'Unknown opening').split(':')[0] };
      });
  }
  const all = await chesscomGames(user, 3, n);
  return all.slice(0, n).map((g) => {
    const color = g.white.username.toLowerCase() === lu ? 'white' : 'black';
    const me = g[color];
    const res = me.result === 'win' ? 'w' : DRAWS.has(me.result) ? 'd' : 'l';
    let opening = 'Unknown opening';
    if (g.eco) {
      const seg = g.eco.split('/').pop()!.split('-');
      const k = seg.findIndex((x) => /^\d/.test(x));
      opening = (k > 0 ? seg.slice(0, k) : seg).join(' ');
    }
    return { color, res, opening: opening.split(' ').slice(0, 4).join(' ') };
  });
}

/** Online rating, rapid first, then blitz. */
export async function getRating(p: Platform, user: string): Promise<number | null> {
  if (p === 'lichess') {
    const j = await json<{ perfs?: Record<string, { rating?: number; games?: number }> }>(
      `https://lichess.org/api/user/${encodeURIComponent(user)}`,
    );
    return j.perfs?.rapid?.rating ?? j.perfs?.blitz?.rating ?? null;
  }
  const j = await json<Record<string, { last?: { rating?: number } }>>(
    `https://api.chess.com/pub/player/${encodeURIComponent(user.toLowerCase())}/stats`,
  );
  return j.chess_rapid?.last?.rating ?? j.chess_blitz?.last?.rating ?? null;
}

/** Example data used when games can't be read (for demos). */
export function sampleSummaries(): GameSummary[] {
  const spec: [string, 'white' | 'black', string][] = [
    ['Italian Game', 'white', 'wwdwlw'],
    ['Sicilian Defense', 'black', 'llwldl'],
    ["Queen's Gambit Declined", 'black', 'wlwl'],
    ['London System', 'white', 'wwlw'],
  ];
  return spec.flatMap(([opening, color, rs]) =>
    rs.split('').map((r) => ({ opening, color, res: r as 'w' | 'd' | 'l' })),
  );
}
