import { useEffect, useState } from 'react';
import { useProgress } from '../../lib/progress';
import { Icon } from '../../components/ui';
import type { Module } from '../../types';
import { NextButton } from './shared';

export function Notes({ m }: { m: Module }) {
  const { updateMod } = useProgress();
  const [copied, setCopied] = useState('');
  useEffect(() => updateMod(m.id, (p) => (p.notes ? p : { ...p, notes: true })), [m.id, updateMod]);

  const text = m.concepts
    ? `${m.t}\n` + m.concepts.map((c) => c.t + '\n' + c.notes.map((x) => '• ' + x).join('\n')).join('\n\n')
    : `${m.t}\n` + m.notes.map((x) => '• ' + x).join('\n');

  const copy = () =>
    navigator.clipboard
      ?.writeText(text)
      .then(() => setCopied('Notes copied'))
      .catch(() => setCopied('Copy is blocked here. Select the text instead.'));

  return (
    <div className="pp-card pp-pad">
      <span className="pp-lbl">Revision notes · {m.t}</span>
      {m.concepts ? (
        m.concepts.map((c, j) => (
          <div className="pp-nblock" key={j}>
            <h3>
              <span className="cnn">{j + 1}</span>
              {c.t}
            </h3>
            <ul className="pp-ticks">
              {c.notes.map((x, i) => (
                <li key={i}>
                  <Icon name="check" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <ul className="pp-ticks">
          {m.notes.map((x, i) => (
            <li key={i}>
              <Icon name="check" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      )}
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
