import { useNav } from '../../lib/nav';
import type { Step } from '../../lib/nav';
import { Icon } from '../../components/ui';

/** "Next step" button used at the end of each step. */
export function NextButton({ to, label }: { to: Step; label: string }) {
  const nav = useNav();
  return (
    <button
      type="button"
      className="pp-btn gold"
      onClick={() => {
        nav.go({ step: to });
        document.querySelector('.ppai .pp-msteps')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }}
    >
      {label} <Icon name="arrow" />
    </button>
  );
}

/** Moves between examples or concepts without listing them all. */
export function Switcher({ label, index, total, onChange }: { label: string; index: number; total: number; onChange: (i: number) => void }) {
  return (
    <div className="pp-switch">
      <button type="button" onClick={() => onChange(index - 1)} disabled={index <= 0} aria-label={`Previous ${label}`}>
        <Icon name="back" />
      </button>
      <span>
        {label} {index + 1} of {total}
      </span>
      <button type="button" onClick={() => onChange(index + 1)} disabled={index >= total - 1} aria-label={`Next ${label}`}>
        <Icon name="arrow" />
      </button>
    </div>
  );
}
