import { useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { PLACEMENT } from '../data/placement';
import { LEVELS } from '../data/levels';
import { LEVEL_NAMES, useNav } from '../lib/nav';
import { useProgress } from '../lib/progress';
import { usePuzzle } from '../hooks/usePuzzle';
import { Board } from '../components/Board';
import { Icon, ProgressBar, Segmented, Status } from '../components/ui';
import { FetchError, getRating, validUsername } from '../lib/games';
import type { Platform } from '../types';

function PlacementPuzzle({ idx, onDone }: { idx: number; onDone: (clean: boolean) => void }) {
  const [key, prompt] = PLACEMENT[idx];
  const pz = usePuzzle(key, {
    intro: 'Tap a piece, then where it goes.',
    onSolve: (clean) => setTimeout(() => onDone(clean), 900),
  });
  return (
    <>
      <div className="pp-boardcol">
        <Board {...pz.board} />
      </div>
      <div className="pp-side pp-bottom">
        <h3 className="pp-q">{prompt}</h3>
        <Status kind={pz.status.kind}>{pz.status.text}</Status>
        <button type="button" className="pp-btn ghost sm" onClick={() => onDone(false)}>
          I'm not sure, skip
        </button>
      </div>
    </>
  );
}

export function Placement({ hero }: { hero: ReactNode }) {
  const nav = useNav();
  const { update } = useProgress();
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [rating, setRating] = useState<number | null>(null);
  const [platform, setPlatform] = useState<Platform>('chesscom');
  const [user, setUser] = useState('');
  const [err, setErr] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const n = PLACEMENT.length;

  function finish(r: number | null, s: number) {
    const pLv = s <= 2 ? 1 : s <= 4 ? 2 : 3;
    const rLv = r == null ? null : r < 900 ? 1 : r < 1400 ? 2 : r < 1900 ? 3 : 4;
    const lv = rLv == null ? pLv : Math.round((pLv + rLv * 2) / 3);
    update((st) => ({ ...st, place: { lv, score: s, rating: r, date: Date.now() } }));
    setResult(lv);
  }

  async function submitRating(e: FormEvent) {
    e.preventDefault();
    const u = user.trim();
    if (!validUsername(u)) {
      setErr('Type your username, or skip this step.');
      return;
    }
    setErr('Reading your rating…');
    try {
      const r = await getRating(platform, u);
      if (!r) throw new FetchError('notfound');
      setRating(r);
      finish(r, score);
    } catch (x) {
      setErr(
        x instanceof FetchError && x.kind === 'notfound'
          ? "We couldn't find that username. Check it or skip."
          : "We couldn't read your rating. Skip this step; your coach will check it.",
      );
    }
  }

  const restart = () => {
    setI(0);
    setScore(0);
    setRating(null);
    setResult(null);
    setErr('');
  };

  if (result != null) {
    const L = LEVELS[result - 1];
    const first = L.mods[0];
    return (
      <>
      {hero}
      <div className="pp-card pp-pad">
        <span className="pp-lbl">Your placement</span>
        <h2>
          Start at Level {result} · {LEVEL_NAMES[result]}.
        </h2>
        <p className="pp-sub">
          You solved {score} of {n} puzzles first time{rating ? ` and your online rating is ${rating}` : ''}. {L.goal}
        </p>
        <p className="pp-note">This is the AI's suggestion. Your coach can change your level after your first class.</p>
        <div className="pp-ctas">
          <button type="button" className="pp-btn gold" onClick={() => nav.openModule(first.id)}>
            Start: {first.t} <Icon name="arrow" />
          </button>
          <button type="button" className="pp-btn ghost" onClick={() => nav.go({ view: 'path' })}>
            See all levels
          </button>
        </div>
        <button type="button" className="pp-link" onClick={restart}>
          Take the test again
        </button>
      </div>
      </>
    );
  }

  if (i < n) {
    return (
      <div className="pp-split">
        <div className="pp-top">
          {hero}
          <span className="pp-lbl">
            Puzzle {i + 1} of {n} · solved first time: {score}
          </span>
          <ProgressBar value={((i + 1) / (n + 1)) * 100} />
        </div>
        <PlacementPuzzle
          key={i}
          idx={i}
          onDone={(clean) => {
            if (clean) setScore((s) => s + 1);
            setI((k) => k + 1);
          }}
        />
      </div>
    );
  }

  return (
    <>
    {hero}
    <div className="pp-card pp-pad">
      <span className="pp-lbl">Optional · Your online rating</span>
      <ProgressBar value={(n / (n + 1)) * 100} />
      <h3 className="pp-q">Do you play on Chess.com or Lichess?</h3>
      <p className="pp-muted">Your rating makes the suggestion more accurate. Skip it if you don't play online.</p>
      <form className="pp-form row" onSubmit={submitRating} noValidate>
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
          Username
          <input className="pp-in" value={user} onChange={(e) => setUser(e.target.value)} spellCheck={false} autoComplete="off" />
        </label>
        <button type="submit" className="pp-btn gold">
          Use my rating
        </button>
      </form>
      {err && <p className="pp-err">{err}</p>}
      <div className="pp-ctas">
        <button type="button" className="pp-btn ghost" onClick={() => finish(null, score)}>
          Skip this step
        </button>
      </div>
    </div>
    </>
  );
}
