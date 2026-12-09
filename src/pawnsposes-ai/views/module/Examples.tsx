import { useState } from 'react';
import { useProgress } from '../../lib/progress';
import { useNav } from '../../lib/nav';
import { CRITICAL } from '../../data/critical';
import { ExamplePlayer } from '../../components/ExamplePlayer';
import { Icon } from '../../components/ui';
import type { Module } from '../../types';
import { NextButton, Switcher } from './shared';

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
    <ExamplePlayer
      ex={e}
      showMoves
      onFinished={() => {
        if (isLast) updateMod(m.id, (p) => (p.examples ? p : { ...p, examples: true }));
      }}
      top={
        <div className="pp-exhead">
          <h2 className="pp-extitle">{e.title}</h2>
          <Switcher label="Example" index={i} total={exs.length} onChange={setI} />
        </div>
      }
      bottom={
        <div className="pp-ctas">
          {e.gi != null && hasCM && (
            <button type="button" className="pp-btn ghost sm" onClick={() => nav.go({ step: 'practice' })}>
              <Icon name="target" />
              Critical moments
            </button>
          )}
          {isLast && <NextButton to="notes" label="Revision notes" />}
        </div>
      }
    />
  );
}
