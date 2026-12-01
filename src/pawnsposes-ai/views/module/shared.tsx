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
