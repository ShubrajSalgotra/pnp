import { useCallback, useEffect, useState } from 'react';
import type { Topic } from '../types';

const cache: Record<string, Topic> = {};

/** Loads one topic's lesson, examples, notes and questions. */
export function useTopic(id: string) {
  const [, setLoaded] = useState(0);
  const [failedId, setFailedId] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cache[id]) return;
    let alive = true;
    setFailedId('');
    fetch(`${process.env.PUBLIC_URL || ''}/learn/${id}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((topic: Topic) => {
        cache[id] = topic;
        if (alive) setLoaded((n) => n + 1);
      })
      .catch(() => alive && setFailedId(id));
    return () => {
      alive = false;
    };
  }, [id, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  return { topic: cache[id] as Topic | undefined, failed: failedId === id, retry };
}
