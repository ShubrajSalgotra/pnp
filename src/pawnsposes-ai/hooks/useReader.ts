import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { rangeOf, sentences } from '../lib/speech';

export type ReaderState = 'idle' | 'playing' | 'paused';

/** What is read out: headings, text, questions and answer options, in page order. */
const READABLE = 'h2, h3, h4, p, li, .pp-q, .pp-status, .pp-mco';

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

const stored = (key: string, fallback: string) => {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
};
const store = (key: string, value: string) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* not kept */
  }
};

// Highlights text without touching React's DOM. Older browsers only get the block shading.
function paint(range: Range | null) {
  const h = (window as any).CSS?.highlights;
  if (!h) return;
  if (range) h.set('pp-say', new (window as any).Highlight(range));
  else h.delete('pp-say');
}

function blocksIn(root: Element): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(READABLE)).filter(
    (el) => !el.querySelector(READABLE) && el.getClientRects().length > 0 && !!el.textContent?.trim(),
  );
}

export function useReader(target: RefObject<HTMLElement | null>) {
  const [state, setState] = useState<ReaderState>('idle');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voice, setVoiceName] = useState(() => stored('ppai_voice', ''));
  const [rate, setRateValue] = useState(() => Number(stored('ppai_rate', '1')) || 1);

  const session = useRef(0);
  const pos = useRef({ block: 0, sentence: 0, word: 0 });
  const blocks = useRef<HTMLElement[]>([]);
  const marked = useRef<HTMLElement | null>(null);
  const timer = useRef(0);
  const settings = useRef({ voice, rate, voices });
  settings.current = { voice, rate, voices };

  useEffect(() => {
    if (!canSpeak) return;
    const load = () => {
      const all = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
      // Voices on the device report each word as they speak it; online ones often don't.
      setVoices(all.sort((a, b) => Number(b.localService) - Number(a.localService) || a.name.localeCompare(b.name)));
    };
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);

  const halt = useCallback(() => {
    session.current++;
    if (canSpeak) window.speechSynthesis.cancel();
    window.clearInterval(timer.current);
    paint(null);
    marked.current?.classList.remove('pp-saying');
    marked.current = null;
  }, []);

  const stop = useCallback(() => {
    halt();
    pos.current = { block: 0, sentence: 0, word: 0 };
    setState('idle');
  }, [halt]);

  const speak = useCallback(
    function say(id: number) {
      if (id !== session.current) return;
      const { block, sentence, word } = pos.current;
      const el = blocks.current[block];
      if (!el || !el.isConnected) {
        stop();
        return;
      }
      const list = sentences(el.textContent || '');
      const tokens = list[sentence]?.slice(word);
      if (!tokens?.length) {
        pos.current = sentence + 1 < list.length ? { block, sentence: sentence + 1, word: 0 } : { block: block + 1, sentence: 0, word: 0 };
        say(id);
        return;
      }

      if (marked.current !== el) {
        marked.current?.classList.remove('pp-saying');
        el.classList.add('pp-saying');
        marked.current = el;
        const r = el.getBoundingClientRect();
        if (r.top < 140 || r.bottom > window.innerHeight - 40) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }

      let text = '';
      const starts = tokens.map((t) => {
        const at = text.length;
        text += t.say + ' ';
        return at;
      });
      const show = (i: number) => {
        pos.current = { block, sentence, word: word + i };
        paint(rangeOf(el, tokens[i].start, tokens[i].end));
      };

      const u = new SpeechSynthesisUtterance(text);
      const chosen = settings.current.voices.find((v) => v.name === settings.current.voice) || settings.current.voices[0];
      if (chosen) u.voice = chosen;
      u.lang = chosen?.lang || 'en-IN';
      u.rate = settings.current.rate;

      let heard = false;
      u.onboundary = (e) => {
        if (id !== session.current || (e.name && e.name !== 'word')) return;
        heard = true;
        window.clearInterval(timer.current);
        let i = 0;
        while (i + 1 < starts.length && starts[i + 1] <= e.charIndex) i++;
        show(i);
      };
      u.onstart = () => {
        if (id !== session.current) return;
        show(0);
        // Voices that report no word positions: move the highlight by estimated speaking time.
        let i = 0;
        let due = 0;
        const began = Date.now();
        const length = (k: number) => ((tokens[k].say.length + 1) * 68) / u.rate;
        window.clearInterval(timer.current);
        timer.current = window.setInterval(() => {
          const elapsed = Date.now() - began;
          if (heard || elapsed < 700) return;
          while (i < tokens.length - 1 && elapsed > due + length(i)) due += length(i++);
          show(i);
        }, 80);
      };
      u.onend = () => {
        if (id !== session.current) return;
        window.clearInterval(timer.current);
        pos.current = { block, sentence: sentence + 1, word: 0 };
        say(id);
      };
      u.onerror = (e) => {
        if (id !== session.current || e.error === 'interrupted' || e.error === 'canceled') return;
        stop();
      };
      window.speechSynthesis.speak(u);
    },
    [stop],
  );

  const run = useCallback(() => {
    halt();
    setState('playing');
    speak(session.current);
  }, [halt, speak]);

  const play = useCallback(() => {
    if (!canSpeak || !target.current) return;
    if (state !== 'paused' || !blocks.current[pos.current.block]?.isConnected) {
      blocks.current = blocksIn(target.current);
      pos.current = { block: 0, sentence: 0, word: 0 };
    }
    run();
  }, [state, run, target]);

  // Pausing cancels and remembers the word: the browser's own pause is unreliable.
  const pause = useCallback(() => {
    halt();
    setState('paused');
  }, [halt]);

  const setVoice = (name: string) => {
    setVoiceName(name);
    store('ppai_voice', name);
    settings.current.voice = name;
    if (state === 'playing') run();
  };
  const setRate = (value: number) => {
    setRateValue(value);
    store('ppai_rate', String(value));
    settings.current.rate = value;
    if (state === 'playing') run();
  };

  // While reading, tapping a paragraph carries on from there.
  useEffect(() => {
    const root = target.current;
    if (!root || state === 'idle') return;
    const onClick = (e: MouseEvent) => {
      const at = e.target as Element;
      if (at.closest('button, a, input, textarea, select')) return;
      const list = blocksIn(root);
      const i = list.findIndex((el) => el.contains(at));
      if (i < 0) return;
      blocks.current = list;
      pos.current = { block: i, sentence: 0, word: 0 };
      run();
    };
    root.addEventListener('click', onClick);
    // Moving to another part or question ends the reading of the old one.
    const watch = new MutationObserver(() => {
      if (blocks.current[pos.current.block] && !blocks.current[pos.current.block].isConnected) stop();
    });
    watch.observe(root, { childList: true, subtree: true });
    return () => {
      root.removeEventListener('click', onClick);
      watch.disconnect();
    };
  }, [state, target, run, stop]);

  useEffect(() => halt, [halt]);

  return { state, play, pause, stop, voices, voice, setVoice, rate, setRate };
}
