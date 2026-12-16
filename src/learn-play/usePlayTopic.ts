import { useCallback, useEffect, useState } from 'react';
import type { Topic } from './scenes';

const cache: Record<string, Topic> = {};

/** Loads the play version of a topic of levels 2 to 4 (made by scripts/learn-content/build-play.js). */
export function usePlayTopic(id: string, wanted: boolean) {
  const [, setLoaded] = useState(0);
  const [failedId, setFailedId] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!wanted || cache[id]) return;
    let alive = true;
    setFailedId('');
    fetch(`${process.env.PUBLIC_URL || ''}/learn/${id}.play.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((topic: Topic) => {
        cache[id] = topic;
        if (alive) setLoaded((n) => n + 1);
      })
      .catch(() => alive && setFailedId(id));
    return () => {
      alive = false;
    };
  }, [id, wanted, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  return { play: cache[id] as Topic | undefined, failed: failedId === id, retry };
}
