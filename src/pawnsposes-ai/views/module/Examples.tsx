import { useState } from 'react';
import { useProgress } from '../../lib/progress';
import { useNav } from '../../lib/nav';
import { CRITICAL } from '../../data/critical';
import { ExamplePlayer } from '../../components/ExamplePlayer';
import { Icon } from '../../components/ui';
import type { Module } from '../../types';
import { NextButton } from './shared';

export function Examples({ m }: { m: Module }) {
  const { updateMod } = useProgress();
  const nav = useNav();
  const exs = m.ex;
  const [i, setI] = useState(0);
  if (!exs.length)
    return (
      <div className="pp-card pp-pad">
        <p>This module has no board examples yet.</p>
        <div className="pp-ctas">
          <NextButton to="notes" label="Revision notes" />
        </div>
      </div>
    );
  const e = exs[Math.min(i, exs.length - 1)];
  const isLast = i === exs.length - 1;
  const hasCM = (CRITICAL[m.id] || []).length > 0;

  return (
    <>
      <div className="pp-chips pp-exchips">
        {exs.map((x, j) => (
          <button key={j} type="button" className={'pp-chip' + (j === i ? ' on' : '')} onClick={() => setI(j)}>
            {x.gi != null ? 'Master game: ' : ''}
            {x.title}
          </button>
        ))}
      </div>
      <div className="pp-card">
        <span className="pp-lbl">
          Example {i + 1} of {exs.length}
          {e.gi != null ? ' · Master game' : ''}
        </span>
        <h2 className="pp-h2">{e.title}</h2>
        <ExamplePlayer
          ex={e}
          showMoves
          onFinished={() => {
            if (isLast) updateMod(m.id, (p) => (p.examples ? p : { ...p, examples: true }));
          }}
        />
        <p className="pp-note">Tip: use the left and right arrow keys.</p>
        <div className="pp-ctas">
          {!isLast && (
            <button type="button" className="pp-btn ghost" onClick={() => setI(i + 1)}>
              Next example
            </button>
          )}
          {e.gi != null && hasCM && (
            <button type="button" className="pp-btn ghost" onClick={() => nav.go({ step: 'practice' })}>
              <Icon name="target" />
              Find this game's critical moments
            </button>
          )}
          <NextButton to="notes" label="Revision notes" />
        </div>
      </div>
    </>
  );
}
