import { createContext, createElement, ReactNode, useContext, useMemo } from 'react';
import lines from './lines.json';
import type { Topic } from './scenes';

export interface PlayContextValue {
  topic: Topic;
  level: number;
  texts: Record<string, string>;
  /** Lines with a recording, or null when all of them have one. */
  spoken: Set<string> | null;
  /** Generic cheers by level: 'great' becomes 'adGreat' and so on. */
  alias: Record<string, string>;
}

const EMPTY: Topic = { stations: [], notes: [], exam: [], pass: 0, notesFirst: '', hero: { title: '', text: '' } };
export const PlayContext = createContext<PlayContextValue>({ topic: EMPTY, level: 1, texts: {}, spoken: null, alias: {} });

const beginner = lines as Record<string, string>;
const GROWN_UP: Record<string, string> = {
  great: 'adGreat',
  yes: 'adYes',
  examRight: 'adRight',
  examNo: 'adNo',
  examStart: 'adStart',
  examPass: 'adPass',
  examFail: 'adFail'
};

/** Gives the stations, notes and checkpoint of one topic to everything below it. */
export function PlayProvider({ topic, children }: { topic: Topic; children: ReactNode }) {
  const value = useMemo<PlayContextValue>(() => {
    const level = topic.level ?? 1;
    return {
      topic,
      level,
      texts: topic.texts ?? {},
      spoken: topic.spoken ? new Set(topic.spoken) : null,
      alias: level > 1 ? GROWN_UP : {}
    };
  }, [topic]);
  return createElement(PlayContext.Provider, { value }, children);
}

/** Finds the text of a line, whichever level it belongs to. */
export function useText() {
  const { texts, alias } = useContext(PlayContext);
  return (id: string) => {
    const key = alias[id] ?? id;
    return texts[key] ?? beginner[key] ?? texts[id] ?? beginner[id] ?? id;
  };
}
