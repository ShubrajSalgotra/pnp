import { useEffect, useMemo, useRef, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { useProgress } from '../lib/progress';
import { load, save } from '../lib/progress';
import { engine } from '../lib/engine';
import type { EngineState } from '../lib/engine';
import { fenAfter, fmtScore, legalDests, moveNo, parseGame, sanOf, scoreVal, toUci } from '../lib/chess';
import { FetchError, getRawGames, validUsername } from '../lib/games';
import type { RawGame } from '../lib/games';
import { Board } from '../components/Board';
import type { Arrow, MarkKind } from '../components/Board';
import { Icon, ProgressBar, Segmented, Status } from '../components/ui';
import type { StatusKind } from '../components/ui';
import type { Color, MyPuzzle, Platform, Square } from '../types';

const DEMO_PGN = `[White "Anderssen"]
[Black "Dufresne"]
[Result "1-0"]

1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Ba5 6. d4 exd4 7. O-O d3 8. Qb3 Qf6 9. e5 Qg6 10. Re1 Nge7 11. Ba3 b5 12. Qxb5 Rb8 13. Qa4 Bb6 14. Nbd2 Bb7 15. Ne4 Qf5 16. Bxd3 Qh5 17. Nf6+ gxf6 18. exf6 Rg8 19. Rad1 Qxf3 20. Rxe7+ Nxe7 21. Qxd7+ Kxd7 22. Bf5+ Ke8 23. Bd7+ Kf8 24. Bxe7# 1-0`;

const MAX_FOUND = 10;

/** Engine scan: finds moves in the player's games that lost 1.5 pawns or more. */
async function scan(
  list: RawGame[],
  cancelled: () => boolean,
  onProgress: (pct: number, text: string) => void,
): Promise<MyPuzzle[]> {
  const out: MyPuzzle[] = [];
  const games = list.map((x) => ({ ...x, g: parseGame(x.pgn) })).filter((x) => x.g);
  const total = games.reduce((a, x) => a + x.g!.plies.filter((p, i) => i >= 10 && p.color === x.color).length, 0) || 1;
  let done = 0;
  for (const x of games) {
    const plies = x.g!.plies;
    for (let i = 10; i < plies.length && out.length < MAX_FOUND; i++) {
      const p = plies[i];
      if (p.color !== x.color) continue;
      if (cancelled()) return out;
      done++;
      onProgress(
        Math.round((done / total) * 100),
        `Checking your move ${moveNo(p)} ${p.san} (${x.label}) · ${out.length} mistake${out.length === 1 ? '' : 's'} found`,
      );
      const best = await engine.eval(p.fen, null, 300);
      if (!best) {
        if (engine.state === 'failed' || cancelled()) return out;
        continue;
      }
      if (best.best === p.uci) continue;
      const mine = await engine.eval(p.fen, p.uci, 300);
      if (!mine) {
        if (engine.state === 'failed' || cancelled()) return out;
        continue;
      }
      const bv = scoreVal(best.score);
      const d = bv - scoreVal(mine.score);
      if (d >= 150 && bv > -400 && Math.abs(bv) < 20000)
        out.push({ fen: p.fen, best: best.best, bs: best.score, played: p.uci, psan: p.san, ps: mine.score, label: x.label, mv: moveNo(p) });
    }
  }
  return out;
}

const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export function MyPuzzles({ hero }: { hero: ReactNode }) {
  const { myPuzzles, setMyPuzzles, addCoins } = useProgress();
  const [platform, setPlatform] = useState<Platform>('chesscom');
  const [user, setUser] = useState('');
  const [paste, setPaste] = useState(false);
  const [pgn, setPgn] = useState('');
  const [pasteColor, setPasteColor] = useState<Color>('w');
  const [note, setNote] = useState<{ text: ReactNode; bad?: boolean }>({
    text: 'Reads your last 5 games. The engine runs on your device and takes about a minute.',
  });
  const [prog, setProg] = useState<{ pct: number; text: string } | null>(null);
  const [eng, setEng] = useState<EngineState>(engine.state);
  const [idx, setIdx] = useState(0);
  const cancelled = useRef(false);

  useEffect(() => engine.onState(setEng), []);
  useEffect(() => {
    const me = load<{ p: Platform; u: string } | null>('ppai_me', null);
    if (me) {
      setPlatform(me.p);
      setUser(me.u);
    }
  }, []);

  async function run(list: RawGame[], src: string) {
    cancelled.current = false;
    setProg({ pct: 0, text: 'Starting the engine…' });
    const out = await scan(list, () => cancelled.current, (pct, text) => setProg({ pct, text }));
    setProg(null);
    if (engine.state === 'failed') {
      setNote({ text: "The engine couldn't start on this device. Try another browser.", bad: true });
      return;
    }
    if (!out.length) {
      setNote({
        text: cancelled.current
          ? 'Scan stopped. No mistakes found yet.'
          : 'No big mistakes found in these games. Nice! Try more games, or play some puzzles at your level.',
      });
      return;
    }
    setMyPuzzles(out);
    setIdx(0);
    setNote({ text: `Found ${out.length} position${out.length === 1 ? '' : 's'} to practise from ${src}.` });
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const u = user.trim();
    if (!validUsername(u)) {
      setNote({ text: 'Type your username, or paste games instead.', bad: true });
      return;
    }
    save('ppai_me', { p: platform, u });
    setNote({ text: 'Reading your games…' });
    let list: RawGame[];
    try {
      list = await getRawGames(platform, u, 5);
    } catch (x) {
      setNote({
        text:
          x instanceof FetchError && x.kind === 'notfound' ? (
            <>
              We couldn't find <b>{u}</b>. Check the spelling.
            </>
          ) : (
            "We couldn't read your games. Paste your games instead, or try the famous-game demo."
          ),
        bad: true,
      });
      return;
    }
    if (!list.length) {
      setNote({ text: 'No recent games found.' });
      return;
    }
    run(list, `your last ${list.length} games`);
  }

  function runPaste() {
    const t = pgn.trim();
    if (!t) {
      setNote({ text: 'Paste at least one game first.', bad: true });
      return;
    }
    const parts = t.split(/\n\s*\n(?=\[)/).filter((x) => x.trim());
    run(
      parts.map((x, i) => ({ pgn: x, color: pasteColor, label: `pasted game ${i + 1}` })),
      'your pasted games',
    );
  }

  const busy = !!prog;
  return (
    <div className={'pp-split' + (myPuzzles.length > 0 && !busy ? ' has-puzzle' : '')}>
      <div className="pp-top">
      {hero}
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
            <input
              className="pp-in"
              value={user}
              onChange={(e) => setUser(e.target.value)}
              placeholder="Your username"
              autoComplete="off"
              spellCheck={false}
            />
          </label>
          <button type="submit" className="pp-btn gold" disabled={busy}>
            Find my mistakes
          </button>
        </form>
        <div className="pp-chips">
          <button type="button" className={'pp-chip' + (paste ? ' on' : '')} onClick={() => setPaste(!paste)}>
            <Icon name="copy" />
            Paste PGN games instead
          </button>
          <button
            type="button"
            className="pp-chip"
            disabled={busy}
            onClick={() => run([{ pgn: DEMO_PGN, color: 'b', label: 'the Evergreen Game as Black' }], 'the Evergreen Game, as if you were Black')}
          >
            <Icon name="play" />
            Try it on a famous game
          </button>
        </div>
        {paste && (
          <div className="pp-paste">
            <label className="pp-f">
              Your games (PGN, one or more)
              <textarea className="pp-in mono" rows={5} spellCheck={false} value={pgn} onChange={(e) => setPgn(e.target.value)} />
            </label>
            <div className="pp-form row">
              <Segmented<Color>
                label="I played"
                value={pasteColor}
                onChange={setPasteColor}
                options={[
                  ['w', 'I played White'],
                  ['b', 'I played Black'],
                ]}
              />
              <button type="button" className="pp-btn dark" disabled={busy} onClick={runPaste}>
                Scan pasted games
              </button>
            </div>
          </div>
        )}
        <p className={'pp-note' + (note.bad ? ' bad' : '')}>{note.text}</p>
        {eng === 'loading' && busy && <p className="pp-note">Loading the engine…</p>}
        {prog && (
          <div className="pp-scan">
            <ProgressBar value={prog.pct} />
            <p className="pp-note">{prog.text}</p>
            <button
              type="button"
              className="pp-btn ghost sm"
              onClick={() => {
                cancelled.current = true;
                engine.clear();
              }}
            >
              Stop
            </button>
          </div>
        )}
      </div>
      </div>
      {(busy || !myPuzzles.length) && (
        <div className="pp-boardcol">
          <Board fen={START_FEN} />
        </div>
      )}
      {myPuzzles.length > 0 && !busy && (
        <MyPuzzlePlay
          key={idx + myPuzzles[0].fen}
          list={myPuzzles}
          idx={Math.min(idx, myPuzzles.length - 1)}
          setIdx={setIdx}
          onSolved={(k) => {
            if (myPuzzles[k].solved) return;
            addCoins(5);
            setMyPuzzles(myPuzzles.map((z, j) => (j === k ? { ...z, solved: true } : z)));
          }}
        />
      )}
    </div>
  );
}

function MyPuzzlePlay({ list, idx, setIdx, onSolved }: { list: MyPuzzle[]; idx: number; setIdx: (n: number) => void; onSolved: (k: number) => void }) {
  const z = list[idx];
  const side = z.fen.split(' ')[1] === 'b' ? 'b' : 'w';
  const dests = useMemo(() => legalDests(z.fen), [z.fen]);
  const [fen, setFen] = useState(z.fen);
  const [last, setLast] = useState<[Square, Square] | null>(null);
  const [locked, setLocked] = useState(false);
  const [marks, setMarks] = useState<Record<Square, MarkKind>>({});
  const [arrows, setArrows] = useState<Arrow[]>([]);
  const [status, setStatus] = useState<{ text: ReactNode; kind: StatusKind }>({
    text: (
      <>
        In your game you played <b>{z.psan}</b> ({fmtScore(z.ps)}). There was something better here.
      </>
    ),
    kind: '',
  });
  const alive = useRef(true);
  useEffect(
    () => () => {
      alive.current = false;
    },
    [],
  );

  async function onMove(a: Square, c: Square) {
    const mv = toUci(z.fen, a, c);
    if (!mv) return;
    setLocked(true);
    setFen(fenAfter(z.fen, mv.uci));
    setLast([a, c]);
    setArrows([]);
    if (mv.uci.slice(0, 4) === z.best.slice(0, 4)) {
      setMarks({ [c]: 'ok' });
      setStatus({
        text: (
          <>
            Yes! <b>{mv.san}</b> is the engine's best move ({fmtScore(z.bs)}).
          </>
        ),
        kind: 'ok',
      });
      onSolved(idx);
      return;
    }
    setStatus({ text: 'Checking with the engine…', kind: '' });
    const r = await engine.eval(z.fen, mv.uci, 500);
    if (!alive.current) return;
    if (r && scoreVal(r.score) >= scoreVal(z.bs) - 60) {
      setMarks({ [c]: 'ok' });
      setStatus({
        text: (
          <>
            Good move! <b>{mv.san}</b> ({fmtScore(r.score)}) is almost as strong as the best move.
          </>
        ),
        kind: 'ok',
      });
      onSolved(idx);
      return;
    }
    setStatus({
      text: r ? (
        <>
          Not quite: <b>{mv.san}</b> gives {fmtScore(r.score)}. Try again.
        </>
      ) : (
        'Not the best move. Try again.'
      ),
      kind: 'bad',
    });
    setTimeout(() => {
      if (!alive.current) return;
      setFen(z.fen);
      setLast(null);
      setLocked(false);
    }, 900);
  }

  return (
    <>
      <div className="pp-boardcol">
        <Board fen={fen} orientation={side} dests={dests} locked={locked} onMove={onMove} lastMove={last} marks={marks} arrows={arrows} />
      </div>
      <div className="pp-side pp-bottom">
        <span className="pp-lbl">
          Your puzzle {idx + 1} of {list.length} · {z.label} · move {z.mv}
          {z.solved ? ' · solved' : ''}
        </span>
        <h3 className="pp-q">{side === 'w' ? 'White' : 'Black'} to move. Find a better move.</h3>
        <Status kind={status.kind}>{status.text}</Status>
        <div className="pp-acts">
          <button
            type="button"
            className="pp-btn ghost sm"
            onClick={() => {
              setMarks({ [z.best.slice(0, 2)]: 'hint' });
              setStatus({ text: `Look at the piece on ${z.best.slice(0, 2)}.`, kind: '' });
            }}
          >
            <Icon name="bulb" />
            Hint
          </button>
          <button
            type="button"
            className="pp-btn ghost sm"
            onClick={() => {
              setArrows([{ from: z.best.slice(0, 2), to: z.best.slice(2, 4), color: '#1F7A4D' }]);
              setStatus({
                text: (
                  <>
                    The best move was <b>{sanOf(z.fen, z.best)}</b> ({fmtScore(z.bs)}).
                  </>
                ),
                kind: '',
              });
            }}
          >
            <Icon name="eye" />
            Show the best move
          </button>
        </div>
        <div className="pp-ctas">
          <button type="button" className="pp-btn ghost" disabled={!idx} onClick={() => setIdx(idx - 1)}>
            Previous
          </button>
          <button type="button" className="pp-btn dark" disabled={idx >= list.length - 1} onClick={() => setIdx(idx + 1)}>
            Next puzzle
          </button>
        </div>
        <p className="pp-note">Any move close to the engine's best counts. Scores are from your side of the board.</p>
      </div>
    </>
  );
}
