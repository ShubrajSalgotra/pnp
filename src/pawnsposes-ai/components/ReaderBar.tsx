import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { canSpeak, useReader } from '../hooks/useReader';
import { Icon } from './ui';

const RATES = [0.75, 0.9, 1, 1.15, 1.3, 1.5];

/** Listen button for the header; stop, speed and voice sit in its dropdown. */
export function ReaderBar({ target }: { target: RefObject<HTMLElement | null> }) {
  const r = useReader(target);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  if (!canSpeak) return null;
  const playing = r.state === 'playing';

  return (
    <div className="pp-reader" ref={root} role="group" aria-label="Audio reading">
      <button type="button" className={'pp-reader-play' + (playing ? ' on' : '')} onClick={playing ? r.pause : r.play}>
        <Icon name={playing ? 'pause' : 'sound'} />
        {playing ? 'Pause' : r.state === 'paused' ? 'Resume' : 'Listen'}
      </button>
      <button
        type="button"
        className="pp-reader-more"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Audio settings"
      >
        <Icon name="down" />
      </button>
      {open && (
        <div className="pp-reader-menu">
          {r.state !== 'idle' && (
            <button type="button" className="pp-btn ghost sm" onClick={r.stop}>
              <Icon name="stop" />
              Stop
            </button>
          )}
          <label>
            Speed
            <select value={r.rate} onChange={(e) => r.setRate(Number(e.target.value))}>
              {RATES.map((x) => (
                <option key={x} value={x}>
                  {x}×
                </option>
              ))}
            </select>
          </label>
          {r.voices.length > 1 && (
            <label>
              Voice
              <select value={r.voice || r.voices[0].name} onChange={(e) => r.setVoice(e.target.value)}>
                {r.voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <small>While it reads, tap any paragraph to jump there.</small>
        </div>
      )}
    </div>
  );
}
