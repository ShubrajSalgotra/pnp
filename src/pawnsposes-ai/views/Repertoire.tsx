import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useNav } from '../lib/nav';
import { load, save } from '../lib/progress';
import { FetchError, getGameSummaries, sampleSummaries, validUsername } from '../lib/games';
import type { GameSummary } from '../lib/games';
import { Icon, Segmented } from '../components/ui';
import type { Platform } from '../types';

type Style = 'solid' | 'sharp';

const SUGGEST: Record<Style, Record<'w' | 'e4' | 'd4', [string, string]>> = {
  solid: {
    w: ['1.d4 with the London System', 'A calm, reliable setup you can play against almost anything.'],
    e4: ['The Caro-Kann (1.e4 c6)', 'A solid structure with clear plans.'],
    d4: ["The Queen's Gambit Declined", 'Classical, sound and well understood.'],
  },
  sharp: {
    w: ['1.e4 with the Italian Game', 'Open lines and quick attacks on f7.'],
    e4: ['The Sicilian Defence (1.e4 c5)', 'Unbalanced positions where Black plays for a win.'],
    d4: ["The King's Indian Defence", 'Black lets White take the centre, then attacks it.'],
  },
};

interface OpeningRow {
  name: string;
  n: number;
  s: number;
}

const pct = (x: number) => Math.round(x * 100) + '%';

function byOpening(g: GameSummary[], color: 'white' | 'black'): OpeningRow[] {
  const m: Record<string, GameSummary[]> = {};
  g.filter((x) => x.color === color).forEach((x) => (m[x.opening] = m[x.opening] || []).push(x));
  return Object.entries(m)
    .map(([name, v]) => {
      const w = v.filter((x) => x.res === 'w').length;
      const d = v.filter((x) => x.res === 'd').length;
      return { name, n: v.length, s: (w + d / 2) / v.length };
    })
    .sort((a, b) => b.n - a.n);
}

function OpeningTable({ rows, color }: { rows: OpeningRow[]; color: string }) {
  return (
    <div className="pp-card">
      <span className="pp-lbl">
        As {color} · {rows.reduce((a, o) => a + o.n, 0)} games
      </span>
      {rows.length ? (
        rows.slice(0, 6).map((o) => (
          <div className="pp-obar" key={o.name}>
            <div>
              <b>{o.name}</b>
              <span>
                {o.n} game{o.n === 1 ? '' : 's'} · {pct(o.s)}
              </span>
            </div>
            <div className="pp-prog">
              <i className={o.s >= 0.5 ? 'win' : o.s >= 0.4 ? 'mid' : 'loss'} style={{ width: pct(o.s) }} />
            </div>
          </div>
        ))
      ) : (
        <p className="pp-muted">No games with this colour.</p>
      )}
    </div>
  );
}

export function Repertoire() {
  const nav = useNav();
  const [platform, setPlatform] = useState<Platform>('chesscom');
  const [user, setUser] = useState('');
  const [style, setStyle] = useState<Style>('solid');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<{ g: GameSummary[]; u: string; sample: boolean; style: Style } | null>(null);

  useEffect(() => {
    const me = load<{ p: Platform; u: string } | null>('ppai_me', null);
    if (me) {
      setPlatform(me.p);
      setUser(me.u);
    }
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const u = user.trim();
    if (!validUsername(u)) {
      setErr('Type your username.');
      return;
    }
    setErr('');
    save('ppai_me', { p: platform, u });
    setLoading(true);
    let g: GameSummary[];
    let sample = false;
    try {
      g = await getGameSummaries(platform, u, 50);
      if (!g.length) throw new FetchError('http');
    } catch (x) {
      if (x instanceof FetchError && x.kind === 'notfound') {
        setLoading(false);
        setData(null);
        setErr(`We couldn't find ${u}.`);
        return;
      }
      g = sampleSummaries();
      sample = true;
    }
    setLoading(false);
    setData({ g, u, sample, style });
  }

  return (
    <div>
      <div className="pp-card">
        <form className="pp-form row" onSubmit={submit} noValidate>
          <Segmented<Platform>
            label="Platform"
            value={platform}
            onChange={setPlatform}
            options={[
              ['chesscom', 'Chess.com'],
              ['lichess', 'Lichess'],
            ]}
          />
          <label className="pp-f">
            Your username
            <input className="pp-in" value={user} onChange={(e) => setUser(e.target.value)} placeholder="Your username" autoComplete="off" spellCheck={false} />
          </label>
          <Segmented<Style>
            label="Style"
            value={style}
            onChange={setStyle}
            options={[
              ['solid', 'I like solid'],
              ['sharp', 'I like sharp'],
            ]}
          />
          <button type="submit" className="pp-btn gold" disabled={loading}>
            Analyse my repertoire
          </button>
        </form>
        <p className={'pp-note' + (err ? ' bad' : '')}>{err || 'Reads your last 50 public games.'}</p>
      </div>
      {loading && (
        <div className="pp-grid2 pp-mt">
          <div className="pp-skel" />
          <div className="pp-skel" />
        </div>
      )}
      {data && !loading && <Report {...data} openModule={nav.openModule} />}
    </div>
  );
}

function Report({ g, u, sample, style, openModule }: { g: GameSummary[]; u: string; sample: boolean; style: Style; openModule: (id: string) => void }) {
  const W = byOpening(g, 'white');
  const B = byOpening(g, 'black');
  const nW = g.filter((x) => x.color === 'white').length;
  const nB = g.filter((x) => x.color === 'black').length;
  const gaps: { t: string; d: string }[] = [];
  (
    [
      [W, 'White', nW],
      [B, 'Black', nB],
    ] as [OpeningRow[], string, number][]
  ).forEach(([L, col, n]) => {
    L.filter((o) => o.n >= 2 && o.s < 0.45)
      .slice(0, 2)
      .forEach((o) => gaps.push({ t: `${o.name} as ${col}`, d: `You score ${pct(o.s)} in ${o.n} games. Repair this line first.` }));
    if (L.length >= 6) gaps.push({ t: `Too many openings as ${col}`, d: `${L.length} different openings in ${n} games. Pick one main line and stick to it.` });
  });
  if (!nB) gaps.push({ t: 'No games as Black', d: 'Play some games as Black so we can check your defences.' });
  if (!gaps.length) gaps.push({ t: 'No big gaps found', d: 'Your openings score well. Deepen your main lines and add one surprise weapon.' });
  const S = SUGGEST[style];

  return (
    <div className="pp-mt">
      {sample && (
        <div className="pp-banner">
          <Icon name="bulb" />
          <span>
            We couldn't read games for <b>{u}</b>, so this is a <b>sample repertoire</b> to show how it works.
          </span>
        </div>
      )}
      <span className="pp-lbl">Repertoire · {g.length} games</span>
      <h2 className="pp-h2">@{u}</h2>
      <div className="pp-grid2">
        <OpeningTable rows={W} color="White" />
        <OpeningTable rows={B} color="Black" />
      </div>
      <h2 className="pp-h2 pp-mt">Gaps to fix</h2>
      <div className="pp-grid3">
        {gaps.slice(0, 3).map((x, j) => (
          <div className="pp-card pp-fix" key={j}>
            <span className="num">{j + 1}</span>
            <div>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          </div>
        ))}
      </div>
      <h2 className="pp-h2 pp-mt">Suggested lines for a {style} player</h2>
      <div className="pp-grid3">
        {(
          [
            ['As White', S.w],
            ['Black against 1.e4', S.e4],
            ['Black against 1.d4', S.d4],
          ] as [string, [string, string]][]
        ).map(([h, [t, d]]) => (
          <div className="pp-card" key={h}>
            <span className="pp-lbl">{h}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
      <div className="pp-card pp-learnbar">
        <div>
          <b>Learn the plans behind these lines</b>
          <p className="pp-muted">Level 2 · Opening Foundations, and Level 3 · Pro Repertoire.</p>
        </div>
        <div className="pp-ctas">
          <button type="button" className="pp-btn ghost sm" onClick={() => openModule('l2m4')}>
            Opening Foundations
          </button>
          <button type="button" className="pp-btn gold sm" onClick={() => openModule('l3m4')}>
            Pro Repertoire
          </button>
        </div>
      </div>
    </div>
  );
}
