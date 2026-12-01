import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { useProgress } from '../../lib/progress';
import { useNav, waLink } from '../../lib/nav';
import { CRITICAL } from '../../data/critical';
import { usePuzzle } from '../../hooks/usePuzzle';
import { Board } from '../../components/Board';
import type { MarkKind } from '../../components/Board';
import { Icon, Status } from '../../components/ui';
import type { StatusKind } from '../../components/ui';
import type { DrillChoice, DrillForm, DrillSquare, Module } from '../../types';
import { sideToMove } from '../../lib/chess';
import { CriticalMoments } from './CriticalMoments';
import { NextButton } from './shared';

export function Practice({ m }: { m: Module }) {
  const { mod } = useProgress();
  const hasCM = (CRITICAL[m.id] || []).length > 0;
  const [tab, setTab] = useState<'drill' | 'moments'>(m.drill || m.pz ? 'drill' : 'moments');
  const p = mod(m.id);
  const count = m.drill ? Object.keys(p.dr || {}).length : p.pz || 0;
  const total = m.drill ? m.drill.length : m.pz ? m.pz.length : 0;

  return (
    <>
      {(hasCM || total > 0) && (
        <div className="pp-ptabs" role="tablist" aria-label="Practice">
          {total > 0 && (
            <button type="button" role="tab" aria-selected={tab === 'drill'} onClick={() => setTab('drill')}>
              <Icon name="puzzle" />
              Concept practice{' '}
              <span className="cnt">
                {count}/{total}
              </span>
            </button>
          )}
          {hasCM && (
            <button type="button" role="tab" aria-selected={tab === 'moments'} onClick={() => setTab('moments')}>
              <Icon name="target" />
              Critical moments <span className="cnt">{CRITICAL[m.id].length}</span>
            </button>
          )}
        </div>
      )}
      {tab === 'moments' && hasCM ? <CriticalMoments m={m} /> : m.drill ? <Drills m={m} /> : <ModulePuzzles m={m} />}
    </>
  );
}

/* ---------- Level 1 style: a short list of puzzles ---------- */

function ModulePuzzles({ m }: { m: Module }) {
  const { updateMod, addCoins } = useProgress();
  const list = m.pz || [];
  const [i, setI] = useState(0);
  const [key, prompt] = list[i] || ['', ''];
  const pz = usePuzzle(key, {
    onSolve: (clean) => {
      if (clean) addCoins(5);
      updateMod(m.id, (p) => {
        const s = new Set(p.pzs || []);
        s.add(i);
        return { ...p, pzs: Array.from(s), pz: s.size };
      });
      if (i < list.length - 1) setTimeout(() => setI((k) => k + 1), 1100);
    },
  });
  if (!list.length) return null;
  return (
    <div className="pp-pzpage">
      <Board {...pz.board} />
      <div className="pp-side">
        <span className="pp-lbl">
          Practice {i + 1} of {list.length}
        </span>
        <h3 className="pp-q">{prompt}</h3>
        <Status kind={pz.status.kind}>{pz.status.text}</Status>
        <div className="pp-acts">
          <button type="button" className="pp-btn ghost sm" onClick={pz.hint}>
            <Icon name="bulb" />
            Hint
          </button>
          <button type="button" className="pp-btn ghost sm" onClick={pz.answer}>
            <Icon name="eye" />
            Show answer
          </button>
        </div>
        <div className="pp-ctas">
          {i < list.length - 1 && (
            <button type="button" className="pp-btn ghost" onClick={() => setI(i + 1)}>
              Next puzzle
            </button>
          )}
          <NextButton to="check" label="Take the checkpoint" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Concept practice: puzzles, squares, choices and reflection ---------- */

function Drills({ m }: { m: Module }) {
  const { mod, updateMod, addCoins } = useProgress();
  const L = m.drill || [];
  const [i, setI] = useState(0);
  const d = L[Math.min(i, L.length - 1)];
  const dn = mod(m.id).dr || {};
  const concept = m.concepts?.[d.c]?.t || '';

  const solve = (coins: boolean) => {
    if (dn[i]) return;
    if (coins) addCoins(5);
    updateMod(m.id, (p) => ({ ...p, dr: { ...(p.dr || {}), [i]: 1 } }));
  };

  const nav = (
    <div className="pp-ctas">
      {i > 0 && (
        <button type="button" className="pp-btn ghost" onClick={() => setI(i - 1)}>
          Previous
        </button>
      )}
      {i < L.length - 1 ? (
        <button type="button" className="pp-btn dark" onClick={() => setI(i + 1)}>
          Next exercise
        </button>
      ) : (
        <NextButton to="check" label="Take the checkpoint" />
      )}
    </div>
  );
  const head = (
    <span className="pp-lbl">
      Exercise {i + 1} of {L.length}
      {concept ? ` · ${concept}` : ''}
    </span>
  );

  return (
    <>
      <div className="pp-ddots">
        {L.map((_, j) => (
          <button
            key={j}
            type="button"
            aria-label={`Exercise ${j + 1}`}
            className={(j === i ? 'on' : '') + (dn[j] ? ' ok' : '')}
            onClick={() => setI(j)}
          >
            {dn[j] ? <Icon name="check" /> : j + 1}
          </button>
        ))}
      </div>
      {(d.k === 'pz' || d.k === 'cpz') && (
        <DrillPuzzleBox key={i} pkey={d.key} prompt={d.t} head={head} nav={nav} onSolve={(clean) => solve(clean)} />
      )}
      {d.k === 'sq' && <DrillSquares key={i} d={d} done={!!dn[i]} head={head} nav={nav} onSolve={() => solve(true)} />}
      {d.k === 'mc' && <DrillChoices key={i} d={d} done={!!dn[i]} head={head} nav={nav} onSolve={() => solve(true)} />}
      {d.k === 'form' && <DrillReflection key={i} m={m} d={d} done={!!dn[i]} head={head} nav={nav} onSolve={() => solve(false)} />}
    </>
  );
}

interface DrillUi {
  head: ReactNode;
  nav: ReactNode;
}

function DrillPuzzleBox({ pkey, prompt, head, nav, onSolve }: DrillUi & { pkey: string; prompt: string; onSolve: (clean: boolean) => void }) {
  const pz = usePuzzle(pkey, { onSolve });
  return (
    <div className="pp-pzpage">
      <Board {...pz.board} />
      <div className="pp-side">
        {head}
        <h3 className="pp-q">{prompt}</h3>
        <Status kind={pz.status.kind}>{pz.status.text}</Status>
        <div className="pp-acts">
          <button type="button" className="pp-btn ghost sm" onClick={pz.hint}>
            <Icon name="bulb" />
            Hint
          </button>
          <button type="button" className="pp-btn ghost sm" onClick={pz.answer}>
            <Icon name="eye" />
            Show answer
          </button>
        </div>
        {nav}
      </div>
    </div>
  );
}

function DrillSquares({ d, done, head, nav, onSolve }: DrillUi & { d: DrillSquare; done: boolean; onSolve: () => void }) {
  const need = d.need || 1;
  const [got, setGot] = useState<string[]>(done ? d.ans : []);
  const [status, setStatus] = useState<{ text: string; kind: StatusKind }>(
    done ? { text: d.why, kind: 'ok' } : { text: 'Tap a square on the board.', kind: '' },
  );
  const [bad, setBad] = useState<{ sq: string; n: number } | null>(null);
  const [tries, setTries] = useState(0);
  const finished = status.kind === 'ok' && (done || got.length >= need || got.length === d.ans.length);

  const marks: Record<string, MarkKind> = {};
  got.forEach((q) => (marks[q] = 'pick'));
  if (bad) marks[bad.sq] = 'bad';

  function tap(q: string) {
    if (finished) return;
    if (d.ans.includes(q)) {
      if (need === 1) {
        setGot(d.ans.length > 1 ? d.ans : [q]);
        setStatus({ text: d.why, kind: 'ok' });
        onSolve();
        return;
      }
      const g = got.includes(q) ? got : [...got, q];
      setGot(g);
      if (g.length >= need) {
        setStatus({ text: d.why, kind: 'ok' });
        onSolve();
      } else setStatus({ text: `Yes, ${q}. Find ${need - g.length} more.`, kind: '' });
    } else {
      setTries((t) => t + 1);
      setBad({ sq: q, n: Date.now() });
      setStatus({ text: tries ? 'Not that one. Try the Hint button.' : `Not ${q}. Try again.`, kind: 'bad' });
    }
  }

  useEffect(() => {
    if (!bad) return;
    const t = setTimeout(() => setBad(null), 600);
    return () => clearTimeout(t);
  }, [bad]);

  return (
    <div className="pp-pzpage">
      <Board fen={d.fen} orientation={sideToMove(d.fen)} marks={marks} onSquareClick={tap} />
      <div className="pp-side">
        {head}
        <h3 className="pp-q">{d.q}</h3>
        <Status kind={status.kind}>{status.text}</Status>
        <div className="pp-acts">
          <button
            type="button"
            className="pp-btn ghost sm"
            onClick={() => setStatus({ text: d.hint || `Look at the ${d.ans[0][0]}-file.`, kind: '' })}
          >
            <Icon name="bulb" />
            Hint
          </button>
          <button
            type="button"
            className="pp-btn ghost sm"
            onClick={() => {
              setGot(d.ans);
              setStatus({ text: d.why, kind: '' });
            }}
          >
            <Icon name="eye" />
            Show answer
          </button>
        </div>
        {nav}
      </div>
    </div>
  );
}

function DrillChoices({ d, done, head, nav, onSolve }: DrillUi & { d: DrillChoice; done: boolean; onSolve: () => void }) {
  const [right, setRight] = useState(done);
  const [wrong, setWrong] = useState<number[]>([]);
  const body = (
    <div className="pp-side">
      {head}
      <h3 className="pp-q">{d.q}</h3>
      <div className="pp-mcopts">
        {d.opts.map((o, j) => (
          <button
            key={j}
            type="button"
            className={'pp-mco' + (right && j === d.a ? ' right' : '') + (wrong.includes(j) ? ' wrong' : '')}
            onClick={() => {
              if (right) return;
              if (j === d.a) {
                setRight(true);
                onSolve();
              } else setWrong((w) => [...w, j]);
            }}
          >
            <span>{'ABCD'[j]}</span>
            {o}
          </button>
        ))}
      </div>
      {right ? (
        <Status kind="ok">
          <Icon name="check" /> {d.why}
        </Status>
      ) : wrong.length ? (
        <Status kind="bad">Not quite. Read the options again and try another.</Status>
      ) : null}
      {nav}
    </div>
  );
  if (!d.fen) return <div className="pp-mcwrap">{body}</div>;
  return (
    <div className="pp-pzpage">
      <Board fen={d.fen} orientation={sideToMove(d.fen)} />
      {body}
    </div>
  );
}

function DrillReflection({ m, d, done, head, nav, onSolve }: DrillUi & { m: Module; d: DrillForm; done: boolean; onSolve: () => void }) {
  const { mod, updateMod } = useProgress();
  const nv = useNav();
  const saved = mod(m.id).form || {};
  const [vals, setVals] = useState<Record<number, string>>(saved);
  const [err, setErr] = useState('');
  const [ok, setOk] = useState(done);

  const save = () => {
    if (!Object.values(vals).some((v) => v && v.trim())) {
      setErr('Write at least one answer first.');
      return;
    }
    setErr('');
    updateMod(m.id, (p) => ({ ...p, form: vals }));
    setOk(true);
    onSolve();
  };
  const msg = `Hi coach! My game review (${m.t}):\n` + d.fields.map((f, j) => `• ${f}\n  ${vals[j] || '-'}`).join('\n');

  return (
    <div className="pp-mcwrap">
      <div className="pp-side">
        {head}
        <h3 className="pp-q">{d.q}</h3>
        <p className="pp-muted">Write short, honest answers. They're saved on this device.</p>
        {d.fields.map((f, j) => (
          <label className="pp-f" key={j}>
            {f}
            <textarea
              className="pp-in"
              rows={3}
              value={vals[j] || ''}
              onChange={(e) => setVals((v) => ({ ...v, [j]: e.target.value }))}
            />
          </label>
        ))}
        {err && <p className="pp-err">{err}</p>}
        <div className="pp-ctas">
          <button type="button" className="pp-btn gold" onClick={save}>
            <Icon name="check" />
            Save
          </button>
          {nv.links.whatsapp && (
            <a className="pp-btn ghost" href={waLink(nv.links.whatsapp, msg)} target="_blank" rel="noopener noreferrer">
              <Icon name="msg" />
              Send to my coach
            </a>
          )}
        </div>
        {ok && <Status kind="ok">Saved. Bring these notes to your next class.</Status>}
        {nav}
      </div>
    </div>
  );
}
