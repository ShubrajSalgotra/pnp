import React, { useEffect, useRef, useState } from 'react';

interface ChessSceneProps {
  progressRef: React.MutableRefObject<number>;
}

/** Loads three.js on demand so the rest of the page paints first. */
export const ChessScene: React.FC<ChessSceneProps> = ({ progressRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;

    import('./createChessScene')
      .then(({ createChessScene }) => {
        if (cancelled || !containerRef.current) return;
        dispose = createChessScene(containerRef.current, () => progressRef.current);
        setStatus('ready');
      })
      .catch((error) => {
        console.error('3D board unavailable:', error);
        if (!cancelled) setStatus('unavailable');
      });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [progressRef]);

  return (
    <div className="relative h-full w-full" role="img" aria-label="3D chess board that plays a short game as you scroll">
      {status === 'unavailable' && <div className="landing-flat-board" />}
      <div
        ref={containerRef}
        className={`absolute inset-0 transition-opacity duration-700 ${status === 'ready' ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};
