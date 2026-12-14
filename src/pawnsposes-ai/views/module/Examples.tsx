import { useEffect, useState } from 'react';
import { useProgress } from '../../lib/progress';
import type { Module, Topic } from '../../types';
import { ReadingView } from './ReadingView';
import { NextButton, Switcher } from './shared';

export function Examples({ m, topic }: { m: Module; topic: Topic }) {
  const { updateMod } = useProgress();
  const [i, setI] = useState(0);
  const list = topic.examples;
  const isLast = i === list.length - 1;

  useEffect(() => {
    if (isLast) updateMod(m.id, (p) => (p.examples ? p : { ...p, examples: true }));
  }, [isLast, m.id, updateMod]);

  return (
    <ReadingView
      key={i}
      reading={list[i]}
      head={<Switcher label="Example" index={i} total={list.length} onChange={setI} />}
      foot={
        <div className="pp-ctas">
          {!isLast && (
            <button type="button" className="pp-btn dark" onClick={() => setI(i + 1)}>
              Next example
            </button>
          )}
          <NextButton to="notes" label="Revision notes" />
        </div>
      }
    />
  );
}
