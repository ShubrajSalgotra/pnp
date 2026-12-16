import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import { Board, type Arrow, type MarkKind } from '../pawnsposes-ai/components/Board';
import { PlayContext, useText } from './context';
import { Confetti } from './Confetti';
import { Goal, LineId, Position, Scene, reach, toFen } from './scenes';

/** Does this move, played from `fen`, do what the step asks? Returns the position after it, or null. */
function play(fen: string, from: string, to: string, goal: Goal): { game: Chess; right: boolean } {
  const game = new Chess(fen);
  const made = game.move({ from: from as Square, to: to as Square, promotion: 'q' });
  let right: boolean;
  if (typeof goal === 'object') right = [goal.to].flat().includes(made.to) && (!goal.from || made.from === goal.from);
  else if (goal === 'run') right = made.piece === 'k' && !made.captured;
  else if (goal === 'block') right = made.piece !== 'k' && !made.captured;
  else if (goal === 'take') right = !!made.captured;
  else if (goal === 'check') right = game.inCheck();
  else if (goal === 'castle') right = made.isKingsideCastle() || made.isQueensideCastle();
  else if (goal === 'enpassant') right = made.isEnPassant();
  else if (goal === 'promote') right = !!made.promotion;
  else right = game.isCheckmate();
  return { game, right };
}

/** Something drawn on top of a square: a star, a glow, a burst. */
const Markers: React.FC<{ squares: string[]; className: string; children?: React.ReactNode }> = ({ squares, className, children }) => (
  <>
    {squares.map((square) => (
      <span
        key={square}
        className={className}
        style={{ left: `${'abcdefgh'.indexOf(square[0]) * 12.5}%`, top: `${(8 - Number(square[1])) * 12.5}%` }}
        aria-hidden="true"
      >
        {children}
      </span>
    ))}
  </>
);

/** The squares to light up at this point of the spoken line. */
function cuedSquares(scene: Scene, spoken: number | null, line: string): string[] {
  if (spoken === null || !scene.cues) return [];
  const text = line.toLowerCase();
  let squares: string[] = [];
  for (const cue of scene.cues) {
    const at = text.indexOf(cue.word.toLowerCase());
    if (at >= 0 && at / text.length <= spoken + 0.04) squares = cue.squares;
  }
  return squares;
}

function startOf(scene: Scene): Position {
  if (scene.kind === 'watch') return { [scene.path[0]]: scene.piece };
  if (scene.kind === 'tap') return { [scene.from]: scene.piece };
  if (scene.kind === 'solve' || scene.kind === 'choose' || scene.kind === 'replay') return {};
  return scene.position;
}

/** What to light up and point at to show the right answer. */
function rightAnswer(scene: Scene): { squares: string[]; arrows: Arrow[] } {
  const green = (from: string, to: string): Arrow => ({ from, to, color: '#2e8b57' });
  if (scene.kind === 'find') return { squares: scene.targets, arrows: [] };
  if (scene.kind === 'tap') return { squares: reach({ [scene.from]: scene.piece }, scene.from), arrows: [] };
  if (scene.kind === 'quiz') return { squares: [scene.answer], arrows: [green(scene.answer, scene.star)] };
  if (scene.kind === 'choose') {
    if (!scene.fen) return { squares: [], arrows: [] };
    if (scene.show) return { squares: scene.show, arrows: [] };
    // The squares the side to move can still go to (none in a stalemate or mate).
    const moves = new Chess(scene.fen).moves({ verbose: true });
    return { squares: moves.map((m) => m.to), arrows: [] };
  }
  if (scene.kind === 'solve') {
    const move = new Chess(scene.fen).moves({ verbose: true }).find((m) => play(scene.fen, m.from, m.to, scene.goal).right);
    return move ? { squares: [move.from, move.to], arrows: [green(move.from, move.to)] } : { squares: [], arrows: [] };
  }
  return { squares: [], arrows: [] };
}

interface ActivityProps {
  scene: Scene;
  say: (id: LineId) => void;
  /** The step is finished; `right` is false only for a wrong answer in the checkpoint. */
  onDone: (right: boolean) => void;
  /** Checkpoint: the first answer counts. */
  exam?: boolean;
  /** A question already answered: show the right answer, locked. */
  review?: boolean;
  /** How far Pip is through this step's line, or null when not saying it. */
  spoken: number | null;
}

/** The board and the activity of one step. Remount it (with a new key) for every step. */
export const Activity: React.FC<ActivityProps> = ({ scene, say, onDone, exam, review, spoken }) => {
  const [position, setPosition] = useState(() => startOf(scene));
  const textOf = useText();
  const { level } = useContext(PlayContext);
  const [fen, setFen] = useState(() => (scene.kind === 'solve' || scene.kind === 'choose' || scene.kind === 'replay' ? scene.fen : ''));
  const [lastMove, setLastMove] = useState<[string, string] | null>(null);
  const [bounce, setBounce] = useState<{ from: string; to: string; n: number } | null>(null);
  const [marks, setMarks] = useState<Record<string, MarkKind>>({});
  const [stars, setStars] = useState(scene.kind === 'stars' ? scene.stars : scene.kind === 'quiz' ? [scene.star] : []);
  const [arrows, setArrows] = useState<Arrow[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [done, setDone] = useState(!!review);
  /** After a wrong checkpoint answer the board shows the right one. */
  const [reveal, setReveal] = useState(!!review);
  const [misses, setMisses] = useState(0);
  /** While the rest of the line plays, the board waits. */
  const [playing, setPlaying] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((timer) => window.clearInterval(timer)), []);
  /** A wrong answer in the checkpoint shakes the board once. */
  const [shook, setShook] = useState(false);
  /** A right answer in the checkpoint sets off the party poppers. */
  const [party, setParty] = useState(false);
  // The last tap (a ripple) and the last success (a burst).
  const [tap, setTap] = useState<{ square: string; n: number } | null>(null);
  const [burst, setBurst] = useState<{ square: string; n: number } | null>(null);
  /** A piece the child tapped while just looking. */
  const [looked, setLooked] = useState<string | null>(null);
  const celebrate = useCallback((square: string) => {
    setBurst((last) => ({ square, n: (last?.n ?? 0) + 1 }));
    // A short buzz on phones, like a good move on chess.com.
    try { navigator.vibrate?.(35); } catch { /* not supported */ }
  }, []);

  const finish = useCallback((right = true) => {
    setDone(true);
    say(!right ? scene.why ?? 'examNo' : scene.after ?? (exam ? 'examRight' : 'great'));
    if (right && exam && !review) setParty(true);
    if (!right) {
      setReveal(true);
      // Levels 2 to 4 have no voice for a wrong answer, so the screen has to say it: a shake and a buzz.
      if (level > 1) {
        setShook(true);
        try { navigator.vibrate?.([120, 60, 120]); } catch { /* not supported */ }
      }
    }
    onDone(right);
  }, [exam, level, review, scene.why, scene.after, say, onDone]);

  /** A wrong answer: try again, or in the checkpoint move on. */
  const miss = (line: LineId) => {
    setMisses((count) => count + 1);
    // A solve step that keeps going wrong shows the right move.
    if (!exam && scene.kind === 'solve' && misses >= 2) setReveal(true);
    if (exam) finish(false);
    else say(line);
  };

  const move = useCallback((from: string, to: string) => {
    setPosition((current) => {
      const next = { ...current, [to]: current[from] };
      delete next[from];
      return next;
    });
    setLastMove([from, to]);
  }, []);

  // Watch steps play their own moves, then show every direction with arrows.
  useEffect(() => {
    if (scene.kind !== 'watch') {
      if (scene.kind === 'talk' || scene.kind === 'done') onDone(true);
      return;
    }
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      if (step >= scene.path.length) {
        window.clearInterval(timer);
        const home = scene.path[0];
        const ends = Array.from(new Set(scene.path.filter((square) => square !== home)));
        if (scene.piece !== 'P') setArrows(ends.map((to) => ({ from: home, to })));
        onDone(true);
        return;
      }
      move(scene.path[step - 1], scene.path[step]);
    }, 900);
    return () => window.clearInterval(timer);
    // The step never changes while this component is mounted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A watch-and-learn replay: the moves are played one by one with an arrow, and can be watched again.
  const [run, setRun] = useState(0);
  const [watched, setWatched] = useState(false);
  const told = useRef(false);
  useEffect(() => {
    if (scene.kind !== 'replay') return;
    setFen(scene.fen);
    setLastMove(null);
    setArrows([]);
    setWatched(false);
    let at = 0;
    const timer = window.setInterval(() => {
      if (at >= scene.moves.length) {
        window.clearInterval(timer);
        setWatched(true);
        if (!told.current) { told.current = true; onDone(true); }
        return;
      }
      const next = scene.moves[at];
      setFen(next.fen);
      setLastMove([next.from, next.to]);
      setArrows([{ from: next.from, to: next.to, color: '#e7ac20' }]);
      at += 1;
    }, 1500);
    if (!scene.moves.length) { setWatched(true); onDone(true); }
    return () => window.clearInterval(timer);
    // `run` restarts the show; the step itself never changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [run]);

  const flash = (square: string) => {
    setMarks((current) => ({ ...current, [square]: 'bad' }));
    if (exam) return;
    window.setTimeout(() => setMarks((current) => {
      const next = { ...current };
      if (next[square] === 'bad') delete next[square];
      return next;
    }), 700);
  };

  const onSquare = (square: string) => {
    if (scene.kind === 'talk' || scene.kind === 'done') {
      // Touching a piece makes it jump and shows where it can go.
      setLooked(position[square] ? square : null);
      return;
    }
    if (done || marks[square] === 'ok') return;
    if (scene.kind === 'tap' || scene.kind === 'find') {
      if (scene.kind === 'tap' && square === scene.from) return;
      const good = scene.kind === 'tap' ? reach(position, scene.from) : scene.targets;
      if (!good.includes(square)) {
        flash(square);
        miss(scene.wrong);
        return;
      }
      const next = { ...marks, [square]: 'ok' as const };
      setMarks(next);
      celebrate(square);
      if (scene.kind === 'find' && scene.place) setPosition((current) => ({ ...current, [square]: scene.place as string }));
      const need = scene.kind === 'tap' ? Math.min(3, good.length) : scene.need ?? scene.targets.length;
      if (Object.values(next).filter((mark) => mark === 'ok').length >= need) finish();
      else say('yes');
      return;
    }
    if (scene.kind === 'quiz') {
      if (!position[square]) return;
      if (square !== scene.answer) {
        flash(square);
        miss('noQuiz');
        return;
      }
      setMarks({ [square]: 'ok' });
      setStars([]);
      move(square, scene.star);
      celebrate(scene.star);
      finish();
    }
  };

  const onMove = (from: string, to: string) => {
    if (scene.kind === 'solve') {
      const { game, right } = play(fen, from, to, scene.goal);

      if (!right) {
        // Put the piece back, so the right move can be shown from the same position.
        setBounce((previous) => ({ from, to, n: (previous?.n ?? 0) + 1 }));
        miss(scene.wrong);
        return;
      }
      setFen(game.fen());
      setLastMove([from, to]);
      celebrate(to);
      if (scene.line?.length && !exam) {
        // The rest of the line plays itself, so the child sees how the idea wins.
        setPlaying(true);
        let at = 0;
        const line = scene.line;
        const timer = window.setInterval(() => {
          const next = line[at];
          setFen(next.fen);
          setLastMove([next.from, next.to]);
          at += 1;
          if (at >= line.length) {
            window.clearInterval(timer);
            setPlaying(false);
            celebrate(next.to);
            finish();
          }
        }, 1100);
        timers.current.push(timer);
        return;
      }
      finish();
      return;
    }
    move(from, to);
    if (scene.kind === 'stars' && stars.includes(to)) {
      const left = stars.filter((square) => square !== to);
      setStars(left);
      celebrate(to);
      if (!left.length) finish();
      else say('yes');
    }
    if (scene.kind === 'capture' && position[to] === 'p') {
      celebrate(to);
      if (Object.values(position).filter((piece) => piece === 'p').length === 1) finish();
      else say('yes');
    }
  };

  const choose = (index: number) => {
    if (scene.kind !== 'choose' || done) return;
    setPicked(index);
    if (index === scene.answer) finish();
    else miss(scene.wrong);
  };

  const dests = useMemo(() => {
    if (scene.kind === 'solve') {
      const out: Record<string, string[]> = {};
      new Chess(fen).moves({ verbose: true }).forEach((m) => (out[m.from] ||= []).push(m.to));
      return out;
    }
    if (scene.kind !== 'stars' && scene.kind !== 'capture') return null;
    const movable = scene.move ?? 'RBQKN';
    return Object.fromEntries(
      Object.keys(position)
        .filter((square) => movable.includes(position[square]))
        .map((square) => [
          square,
          // Pawns only capture in a capture step, so they cannot walk past their target.
          reach(position, square).filter((to) => !(scene.kind === 'capture' && position[square] === 'P') || position[to] === 'p')
        ])
    );
  }, [scene, fen, position]);

  // What lights up: the words being spoken, a piece the child touched, or a hint after two mistakes.
  const cued = cuedSquares(scene, spoken, textOf(scene.say));
  const noBoard = scene.kind === 'choose' && !scene.fen;
  const hint = !exam && !done && misses >= 2 && (scene.kind === 'find' || scene.kind === 'quiz')
    ? (scene.kind === 'quiz' ? [scene.answer] : scene.targets.length <= 4 ? scene.targets.filter((square) => marks[square] !== 'ok') : [])
    : [];
  const touched = looked && position[looked] ? reach(position, looked) : [];
  const introduced = spoken !== null && (scene.kind === 'watch' || scene.kind === 'tap' || scene.kind === 'stars' || scene.kind === 'capture')
    ? Object.keys(position).filter((square) => 'RBQKNP'.includes(position[square]) && (!('move' in scene) || !scene.move || scene.move.includes(position[square])))
    : [];
  const inCheck = fen && new Chess(fen).inCheck()
    ? new Chess(fen).board().flat().filter((p) => p && p.type === 'k' && p.color === new Chess(fen).turn()).map((p) => p!.square as string)
    : [];
  const answer = reveal ? rightAnswer(scene) : { squares: [], arrows: [] };
  // A solve step shows what to move: a glowing piece and an arrow, from the start or after two wrong tries.
  const guide = scene.kind === 'solve' && !exam && !done && !reveal && (scene.hint || misses >= 2) ? rightAnswer(scene) : null;
  let sideArrows = arrows;
  if (scene.kind === 'talk' && scene.say === 'check') sideArrows = [{ from: 'e8', to: 'e1', color: '#d0533a' }];
  if (reveal) sideArrows = answer.arrows;
  if (guide) sideArrows = guide.arrows;

  return (
    <div className={`lp-side${shook ? ' shake' : ''}`}>
      {party && <Confetti />}
      {!noBoard && (
        <div
          className="lp-board"
          onPointerDown={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            const file = Math.floor(((event.clientX - box.left) / box.width) * 8);
            const rank = 8 - Math.floor(((event.clientY - box.top) / box.height) * 8);
            if (file >= 0 && file < 8 && rank >= 1 && rank <= 8) setTap((last) => ({ square: 'abcdefgh'[file] + rank, n: (last?.n ?? 0) + 1 }));
          }}
        >
          <Board
            fen={fen || toFen(position)}
            lastMove={lastMove}
            marks={marks}
            arrows={sideArrows}
            keepArrows
          hop={[...cued, ...introduced, ...(looked ? [looked] : [])]}
            dests={dests}
            bounce={bounce}
            locked={done || playing}
            onMove={onMove}
            onSquareClick={scene.kind === 'tap' || scene.kind === 'quiz' || scene.kind === 'find' || scene.kind === 'talk' || scene.kind === 'done' ? onSquare : undefined}
          />
          {guide && guide.squares.length > 1 && <Markers squares={[guide.squares[0]]} className="lp-glow from" />}
          {guide && guide.squares.length > 1 && <Markers squares={[guide.squares[1]]} className="lp-glow hint" />}
          <Markers squares={cued} className="lp-glow" />
          <Markers squares={hint} className="lp-glow hint" />
          <Markers squares={touched} className="lp-glow touched" />
          <Markers squares={inCheck} className="lp-glow danger" />
          <Markers squares={answer.squares} className="lp-glow answer" />
          <Markers squares={stars} className="lp-star">★</Markers>
          {tap && <Markers key={`tap-${tap.n}`} squares={[tap.square]} className="lp-ripple" />}
          {burst && (
            <Markers key={`burst-${burst.n}`} squares={[burst.square]} className="lp-burst">
              <span className="lp-ring" />
              {[0, 1, 2, 3, 4, 5, 6, 7].map((ray) => <i key={ray} style={{ '--a': `${ray * 45}deg` } as React.CSSProperties} />)}
              ✨
            </Markers>
          )}
          {burst && <span key={`flash-${burst.n}`} className="lp-flash" aria-hidden="true" />}
          {burst && <Markers key={`badge-${burst.n}`} squares={[burst.square]} className="lp-badge"><b>✓</b></Markers>}
          {scene.kind === 'replay' && watched && (
            <button type="button" className="lp-rewatch" onClick={() => setRun((n) => n + 1)}>↻ Watch again</button>
          )}
        </div>
      )}
      {scene.kind === 'choose' && (
        <div className={`lp-options${noBoard || scene.options.some((option) => option.length > 22) ? ' stack' : ''}`}>
          {scene.options.map((option, index) => (
            <button
              key={option}
              type="button"
              disabled={done}
              className={index === scene.answer && (reveal || picked === index) ? 'right' : picked === index ? 'wrong' : ''}
              onClick={() => choose(index)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
