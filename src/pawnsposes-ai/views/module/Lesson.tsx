import { useEffect } from 'react';
import { useProgress } from '../../lib/progress';
import { Rich } from '../../components/Rich';
import { Icon } from '../../components/ui';
import type { Module, Topic } from '../../types';
import { ReadingView } from './ReadingView';
import { NextButton, Switcher } from './shared';

export function Lesson({ m, topic }: { m: Module; topic: Topic }) {
  const { mod, updateMod } = useProgress();
  const parts = topic.lesson;
  const ci = Math.max(0, Math.min(mod(m.id).ci || 0, parts.length - 1));

  // mark the open part as read
  useEffect(() => {
    updateMod(m.id, (q) => {
      const r = new Set(q.read || []);
      if (r.has(ci) && q.ci === ci) return q;
      r.add(ci);
      return { ...q, ci, read: Array.from(r), lesson: r.size >= parts.length || q.lesson };
    });
  }, [m.id, ci, parts.length, updateMod]);

  const open = (j: number) => {
    updateMod(m.id, (q) => ({ ...q, ci: j }));
    document.querySelector('.ppai .pp-full')?.scrollTo(0, 0);
  };

  return (
    <ReadingView
      key={ci}
      reading={parts[ci]}
      head={<Switcher label="Part" index={ci} total={parts.length} onChange={open} />}
      intro={ci === 0 && topic.intro ? <Rich md={topic.intro} /> : null}
      foot={
        <div className="pp-ctas">
          {ci < parts.length - 1 ? (
            <button type="button" className="pp-btn gold" onClick={() => open(ci + 1)}>
              Next part <Icon name="arrow" />
            </button>
          ) : (
            <NextButton to="examples" label="See the examples" />
          )}
        </div>
      }
    />
  );
}
