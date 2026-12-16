import { useEffect, useRef } from 'react';

/** Left and right arrow keys step backwards and forwards, for a coach at a keyboard. */
export function useArrowKeys(back: () => void, forward: () => void) {
  const actions = useRef({ back, forward });
  actions.current = { back, forward };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if ((event.target as Element).closest?.('input, textarea, select')) return;
      // Not while a popup such as the booking form is open over the lesson.
      if (document.querySelector('[role="dialog"][data-state="open"]')) return;
      if (event.key === 'ArrowLeft') actions.current.back();
      else if (event.key === 'ArrowRight') actions.current.forward();
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
