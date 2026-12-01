import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { CRITICAL } from '../../data/critical';
import { GAMES } from '../../data/games';
import { useProgress } from '../../lib/progress';
import { engine } from '../../lib/engine';
import { fenAfter, legalDests, sanOf, scoreVal, toUci } from '../../lib/chess';
import { Board } from '../../components/Board';
import type { Arrow, MarkKind } from '../../components/Board';
import { Icon, ProgressBar, Stars, Status } from '../../components/ui';
import type { StatusKind } from '../../components/ui';
import type { CriticalMoment, Module, Square } from '../../types';
import { NextButton } from './shared';

const COLS = ['#E7AC20', '#3F7FBF', '#8E5BB5'];
const fmt = (s: number) =>
  Math.abs(s) >= 50000 ? (s > 0 ? 'mate' : 'gets mated') : (s >= 0 ? '+' : '−') + (Math.abs(s) / 100).toFixed(2);
const verdict = (d: number): [string, 'ok' | 'mid' | 'bad'] =>
  d <= 30 ? ['Best', 'ok'] : d <= 90 ? ['Strong', 'ok'] : d <= 200 ? ['Playable', 'mid'] : ['Misses the point', 'bad'];

interface Cand {
  u: string;
  san: string;
}
interface Row extends Cand {
  s: number | null;
  d: number | null;
  eng?: boolean;
}

export function CriticalMoments({ m }: { m: Module }) {
  const list = CRITICAL[m.id] || [];
  const [i, setI] = useState(0);
  const z = list[Math.min(i, list.length - 1)];
  if (!z) return null;
  return <Moment key={i} m={m} z={z} i={i} count={list.length} setI={setI} />;
}

function Moment({ m, z, i, count, setI }: { m: Module; z: CriticalMoment; i: number; count: number; setI: (n: number) => void }) {
  const { mod, updateMod, addCoins } = useProgress();
  const G = GAMES[String(z.gi)];
  const side = z.fen.split(' ')[1];
  const earned = (mod(m.id).cm || {})[i];
  const dests = useMemo(() => legalDests(z.fen), [z.fen]);
  const [cands, setCands] = useState<Cand[]>([]);
  const [busy, setBusy] = useState(false);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [stars, setStars] = useState(0);
  const [status, setStatus] = useState<{ text: ReactNode; kind: StatusKind }>({
    text: 'Tap a piece, then a square, to add a candidate. Nothing moves yet.',
    kind: '',
  });
  const [marks, setMarks] = useState<Record<Square, MarkKind>>({});
  const [replay, setReplay] = useState<{ fen: string; last: [Square, Square] } | null>(null);
  const [playing, setPlaying] = useState(false);
  const alive = useRef(true);
  useEffect(
    () => () => {
      alive.current = false;
    },
    [],
  );

  const top = z.pv[0];

  function addCand(a: Square, c: Square) {
    if (busy || rows) return;
    const mv = toUci(z.fen, a, c);
    if (!mv) return;
    if (cands.some((x) => x.u === mv.uci)) return setStatus({ text: 'Already on your list.', kind: '' });
    if (cands.length >= 3) return setStatus({ text: 'Three candidates is the limit. Remove one to add another.', kind: '' });
    setCands([...cands, { u: mv.uci, san: mv.san }]);
  }

  async function check() {
    setBusy(true);
    setStatus({ text: 'The AI is checking your candidates…', kind: '' });
    const best = top.s;
    const scored: Row[] = [];
    for (const x of cands) {
      const k = z.pv.find((v) => v.u === x.u);
      if (k) {
        scored.push({ ...x, s: k.s, d: Math.max(0, best - k.s) });
        continue;
      }
      const r = await engine.eval(z.fen, x.u, 700);
      const s = r ? scoreVal(r.score) : null;
      scored.push({ ...x, s, d: s == null ? null : Math.max(0, best - s) });
    }
    if (!alive.current) return;
    if (!scored.some((r) => r.u === top.u)) scored.push({ u: top.u, san: sanOf(z.fen, top.u), s: best, d: 0, eng: true });
    const mine = scored.filter((r) => !r.eng && r.d != null);
    const bd = mine.length ? Math.min(...mine.map((r) => r.d as number)) : 999;
    const st = bd <= 30 ? 3 : bd <= 90 ? 2 : 1;
    const first = !earned;
    updateMod(m.id, (p) => {
      const cm = { ...(p.cm || {}), [i]: Math.max((p.cm || {})[i] || 0, st) };
      return { ...p, cm, prac: Object.keys(cm).length >= count || p.prac };
    });
    if (first && st >= 2) addCoins(st === 3 ? 10 : 5);
    setStars(st);
    setRows(scored.sort((a, b) => (a.d ?? 999) - (b.d ?? 999)));
    setStatus({
      text:
        st === 3
          ? 'You found the key move. That is exactly how strong players think.'
          : st === 2
            ? 'A strong candidate. One move was even better.'
            : 'The key move was not on your list. It is shown in green on the board.',
      kind: st >= 2 ? 'ok' : 'bad',
    });
    setBusy(false);
  }

  async function playNext() {
    setPlaying(true);
    for (const pl of z.next) {
      if (!alive.current) return;
      setReplay({ fen: fenAfter(pl.fen, pl.uci), last: [pl.uci.slice(0, 2), pl.uci.slice(2, 4)] });
      await new Promise((r) => setTimeout(r, 900));
    }
    if (alive.current) setPlaying(false);
  }

  const arrows: Arrow[] = rows
    ? [
        { from: top.u.slice(0, 2), to: top.u.slice(2, 4), color: '#1F7A4D' },
        ...rows.filter((r) => !r.eng && r.u !== top.u).map((r) => ({ from: r.u.slice(0, 2), to: r.u.slice(2, 4), color: '#C9CED1' })),
      ]
    : cands.map((x, k) => ({ from: x.u.slice(0, 2), to: x.u.slice(2, 4), color: COLS[k] }));

  const mover = side === 'w' ? G?.w : G?.b;

  return (
    <div className="pp-pzpage">
      <Board
        fen={replay ? replay.fen : z.fen}
        orientation={side === 'b' ? 'b' : 'w'}
        dests={replay || rows ? null : dests}
        onMove={addCand}
        lastMove={replay ? replay.last : null}
        arrows={replay ? [] : arrows}
        marks={replay ? {} : marks}
      />
      <div className="pp-side pp-cmside">
        <span className="pp-lbl">
          Critical moment {i + 1} of {count} · {earned ? `${earned} star${earned > 1 ? 's' : ''} earned` : 'not tried yet'}
        </span>
        <h3 className="pp-q">{side === 'w' ? 'White' : 'Black'} to move. What would you consider?</h3>
        {G && (
          <p className="pp-muted">
            From {G.w} vs {G.b}, {G.yr}, move {Math.floor(z.ply / 2) + 1}. Only one move keeps the advantage here.
          </p>
        )}
        <div className="pp-cmthink">
          <b>Think like a coach</b>
          <ol>
            <li>
              <span>1</span>
              <div>Checks, captures and threats: for both sides.</div>
            </li>
            <li>
              <span>2</span>
              <div>
                Tap up to <b>3 candidate moves</b> on the board.
              </div>
            </li>
            <li>
              <span>3</span>
              <div>Check them. The AI ranks every candidate.</div>
            </li>
          </ol>
        </div>
        <div className="pp-cmcands">
          {cands.length ? (
            cands.map((x, k) => (
              <span className="pp-cmc" key={x.u} style={{ ['--c' as string]: COLS[k] }}>
                <i />
                {x.san}
                {!rows && (
                  <button type="button" aria-label={`Remove ${x.san}`} onClick={() => setCands(cands.filter((_, j) => j !== k))}>
                    ×
                  </button>
                )}
              </span>
            ))
          ) : (
            <span className="pp-muted">No candidates yet.</span>
          )}
        </div>
        <Status kind={status.kind}>
          {rows && <Stars n={stars} />}
          {rows && <br />}
          {status.text}
        </Status>
        {!rows && (
          <div className="pp-acts">
            <button type="button" className="pp-btn gold sm" disabled={!cands.length || busy} onClick={check}>
              <Icon name="check" />
              Check my candidates
            </button>
            <button
              type="button"
              className="pp-btn ghost sm"
              onClick={() => {
                setMarks({ [top.u.slice(0, 2)]: 'hint' });
                setStatus({
                  text: (
                    <>
                      Clue: look at the piece on <b>{top.u.slice(0, 2)}</b>. Module idea: {m.key[i % m.key.length]}.
                    </>
                  ),
                  kind: '',
                });
              }}
            >
              <Icon name="bulb" />
              Clue
            </button>
          </div>
        )}
        {rows && (
          <div>
            <div className="pp-cmtab">
              {rows.map((r) => {
                const [v, c] = r.d == null ? ['Not scored', 'mid' as const] : verdict(r.d);
                return (
                  <div className="pp-cmrow" key={r.u}>
                    <b>{r.san}</b>
                    <span className={'pp-cmv ' + c}>{r.eng ? 'AI best · not on your list' : v}</span>
                    <ProgressBar value={r.d == null ? 0 : Math.max(6, 100 - Math.min(r.d, 400) / 4)} />
                    <small>{r.s == null ? '' : fmt(r.s)}</small>
                  </div>
                );
              })}
            </div>
            <p className="pp-small">
              {z.uci === top.u ? (
                <>
                  <b>{mover}</b> played <b>{z.san}</b> here, the same move the AI likes most.
                </>
              ) : (
                <>
                  In the game, <b>{z.san}</b> was played.
                </>
              )}
            </p>
            {replay && !playing ? (
              <button type="button" className="pp-btn ghost sm" onClick={() => setReplay(null)}>
                <Icon name="redo" />
                Back to the position
              </button>
            ) : (
              <button type="button" className="pp-btn ghost sm" disabled={playing} onClick={playNext}>
                <Icon name="play" />
                See what happened next
              </button>
            )}
          </div>
        )}
        <div className="pp-ctas">
          {i > 0 && (
            <button type="button" className="pp-btn ghost" onClick={() => setI(i - 1)}>
              Previous
            </button>
          )}
          {i < count - 1 && (
            <button type="button" className="pp-btn dark" onClick={() => setI(i + 1)}>
              Next moment
            </button>
          )}
          <NextButton to="check" label="Take the checkpoint" />
        </div>
      </div>
    </div>
  );
}
