import type { ReactNode } from 'react';

const ICONS: Record<string, string> = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z',
  eye: 'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  redo: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5',
  play: 'M8 5l11 7-11 7z',
  sound: 'M11 5L6 9H3v6h3l5 4zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11',
  down: 'M6 9l6 6 6-6',
  pause: 'M8 5v14M16 5v14',
  stop: 'M7 7h10v10H7z',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  puzzle: 'M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3h7z',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5M8 7h7',
  notes: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4',
  msg: 'M4 5h16v11H9l-5 4z',
  star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.5-4.5',
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14',
  coin: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 10h6M9 14h6',
};

export function Icon({ name, className }: { name: keyof typeof ICONS | string; className?: string }) {
  return (
    <svg className={'ppi' + (className ? ' ' + className : '')} viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICONS[name] || ''} />
    </svg>
  );
}

export type StatusKind = '' | 'ok' | 'bad';

export function Status({ kind = '', children, id }: { kind?: StatusKind; children: ReactNode; id?: string }) {
  return (
    <div className={'pp-status' + (kind ? ' ' + kind : '')} role="status" aria-live="polite" id={id}>
      {children}
    </div>
  );
}

export function Stars({ n }: { n: number }) {
  return (
    <span className="pp-stars" aria-label={`${n} of 3 stars`}>
      {[1, 2, 3].map((k) => (
        <Icon key={k} name="star" className={k <= n ? 'on' : ''} />
      ))}
    </span>
  );
}

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="pp-prog" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)}>
      <i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: [T, string][];
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div className="pp-seg" role="group" aria-label={label}>
      {options.map(([v, t]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>
          {t}
        </button>
      ))}
    </div>
  );
}
