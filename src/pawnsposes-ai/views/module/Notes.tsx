import { useEffect, useRef, useState } from 'react';
import { useProgress } from '../../lib/progress';
import { Rich } from '../../components/Rich';
import { Icon } from '../../components/ui';
import type { Module, Topic } from '../../types';
import { NextButton } from './shared';

export function Notes({ m, topic }: { m: Module; topic: Topic }) {
  const { updateMod } = useProgress();
  const [copied, setCopied] = useState('');
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => updateMod(m.id, (p) => (p.notes ? p : { ...p, notes: true })), [m.id, updateMod]);

  const copy = () =>
    navigator.clipboard
      ?.writeText(`${m.t}\n${body.current?.innerText || ''}`)
      .then(() => setCopied('Notes copied'))
      .catch(() => setCopied('Copy is blocked here. Select the text instead.'));

  return (
    <div className="pp-card pp-pad pp-readonly">
      <span className="pp-lbl">Revision notes · {m.t}</span>
      <div ref={body}>
        <Rich md={topic.notes} />
      </div>
      <div className="pp-ctas">
        <button type="button" className="pp-btn ghost" onClick={copy}>
          <Icon name="copy" />
          {copied || 'Copy notes'}
        </button>
        <NextButton to="practice" label="Practise it" />
      </div>
    </div>
  );
}
