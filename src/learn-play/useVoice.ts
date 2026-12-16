import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { PlayContext } from './context';
import type { LineId } from './scenes';

const MUTE_KEY = 'pp_play_muted';

function savedMute(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

/** One narrated line at a time. The mute choice is remembered. */
export function useVoice(first: LineId) {
  const { spoken, alias } = useContext(PlayContext);
  const audio = useRef<HTMLAudioElement | null>(null);
  const [line, setLine] = useState<LineId>(first);
  const [talking, setTalking] = useState(false);
  /** How far through the line Pip is, 0 to 1. */
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(savedMute);
  const mutedRef = useRef(muted);

  const say = useCallback((asked: LineId) => {
    const id = alias[asked] ?? asked;
    setLine(id);
    setProgress(0);
    audio.current ??= new Audio();
    const player = audio.current;
    // A line with no recording is only shown.
    if (spoken && !spoken.has(id)) {
      player.pause();
      setTalking(false);
      return;
    }
    player.src = `${process.env.PUBLIC_URL || ''}/audio/play/${id}.mp3`;
    // A muted line still plays, so the board keeps lighting up in step with the words.
    player.muted = mutedRef.current;
    player.ontimeupdate = () => player.duration && setProgress(player.currentTime / player.duration);
    player.onplay = () => setTalking(true);
    player.onpause = () => setTalking(false);
    player.onended = () => setTalking(false);
    // The text stays on screen if the browser blocks or cannot load the sound.
    player.play()?.catch(() => setTalking(false));
  }, [alias, spoken]);

  const mute = useCallback((value: boolean) => {
    mutedRef.current = value;
    setMuted(value);
    if (audio.current) audio.current.muted = value;
    try {
      localStorage.setItem(MUTE_KEY, String(value));
    } catch {
      /* storage blocked: the choice lasts until the page is closed */
    }
  }, []);

  const stop = useCallback(() => audio.current?.pause(), []);

  useEffect(() => () => audio.current?.pause(), []);
  return { line, talking, progress, muted, say, mute, stop };
}
