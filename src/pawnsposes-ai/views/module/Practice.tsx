import { useState } from 'react';
import { useProgress } from '../../lib/progress';
import { CRITICAL } from '../../data/critical';
import { Icon } from '../../components/ui';
import type { Module, Topic } from '../../types';
import { CriticalMoments } from './CriticalMoments';
import { QuestionView } from './QuestionView';
import { NextButton } from './shared';

export function Practice({ m, topic }: { m: Module; topic: Topic }) {
  const { mod, updateMod, addCoins } = useProgress();
  const hasCM = (CRITICAL[m.id] || []).length > 0;
  const [tab, setTab] = useState<'drill' | 'moments'>('drill');
  const [i, setI] = useState(0);
  const list = topic.practice;
  const done = mod(m.id).pzs || [];

  // An exercise counts once its answer is out; only a clean solve earns coins.
  const solved = (right: boolean) => {
    if (done.includes(i)) return;
    if (right) addCoins(5);
    updateMod(m.id, (p) => {
      const s = new Set(p.pzs || []);
      s.add(i);
      return { ...p, pzs: Array.from(s), pz: s.size };
    });
  };

  return (
    <>
      {hasCM && (
        <div className="pp-ptabs" role="tablist" aria-label="Practice">
          <button type="button" role="tab" aria-selected={tab === 'drill'} onClick={() => setTab('drill')}>
            <Icon name="puzzle" />
            Exercises{' '}
            <span className="cnt">
              {Math.min(done.length, list.length)}/{list.length}
            </span>
          </button>
          <button type="button" role="tab" aria-selected={tab === 'moments'} onClick={() => setTab('moments')}>
            <Icon name="target" />
            Critical moments <span className="cnt">{CRITICAL[m.id].length}</span>
          </button>
        </div>
      )}
      {tab === 'moments' && hasCM ? (
        <CriticalMoments m={m} />
      ) : (
        <QuestionView
          key={i}
          q={list[i]}
          onResult={solved}
          head={
            <span className="pp-lbl">
              Exercise {i + 1} of {list.length}
              {done.includes(i) ? ' · done' : ''}
            </span>
          }
          foot={() => (
            <div className="pp-ctas">
              {i > 0 && (
                <button type="button" className="pp-btn ghost" onClick={() => setI(i - 1)}>
                  Previous
                </button>
              )}
              {i < list.length - 1 ? (
                <button type="button" className="pp-btn dark" onClick={() => setI(i + 1)}>
                  Next exercise
                </button>
              ) : (
                <NextButton to="check" label="Take the checkpoint" />
              )}
            </div>
          )}
        />
      )}
    </>
  );
}
