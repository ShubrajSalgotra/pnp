import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, LayoutGrid, SkipForward } from 'lucide-react';
import { Guide } from './guides';
import { PlayContext, useText } from './context';
import { useProgress } from '../pawnsposes-ai/lib/progress';
import { useNav } from '../pawnsposes-ai/lib/nav';
import { Activity } from './Activity';
import { useVoice } from './useVoice';
import type { Station } from './scenes';
import { StationArt, themeStyle } from './art';
import { SpeechBubble } from './SpeechBubble';
import { useArrowKeys } from './useArrowKeys';
import './learn-play.css';

interface StationPlayerProps {
  station: Station;
  /** Every step was done, none skipped. */
  onFinish: () => void;
  onExit: () => void;
  onNextStation?: () => void;
}

/** Plays one station step by step. A coach can skip, go back or jump to any step. */
const StationPlayer: React.FC<StationPlayerProps> = ({ station, onFinish, onExit, onNextStation }) => {
  const { scenes } = station;
  const { level, spoken } = useContext(PlayContext);
  const text = useText();
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(0);
  const [ready, setReady] = useState(false);
  const solved = useRef(new Set<number>());
  const { line, talking, progress, muted, say, mute } = useVoice(scenes[0].say);
  const scene = scenes[index];
  const last = index === scenes.length - 1;

  const open = (next: number) => {
    setIndex(next);
    setRound((value) => value + 1);
    setReady(false);
    say(scenes[next].say);
  };

  // The tap that opened the station lets the first line play.
  useEffect(() => say(scenes[0].say), [say, scenes]);

  const onDone = useCallback(() => {
    setReady(true);
    solved.current.add(index);
    if (index === scenes.length - 1 && solved.current.size === scenes.length) onFinish();
  }, [index, scenes.length, onFinish]);

  useArrowKeys(
    () => index > 0 && open(index - 1),
    () => (last ? (onNextStation ?? onExit)() : open(index + 1))
  );

  // The first step still to be done before this station's star is earned.
  const missed = scenes.findIndex((_, step) => !solved.current.has(step));

  return (
    <div className="lp lp-scene" style={themeStyle(station.id, level)}>
      <div className="lp-top">
        <button type="button" className="lp-icon" onClick={onExit} aria-label="All stations"><LayoutGrid /></button>
        <div className="lp-steps" role="tablist" aria-label="Steps">
          {scenes.map((item, step) => (
            <button
              key={step}
              type="button"
              role="tab"
              aria-selected={step === index}
              aria-label={`Step ${step + 1} of ${scenes.length}`}
              className={step <= index ? 'on' : ''}
              onClick={() => open(step)}
            />
          ))}
        </div>
      </div>

      <div className="lp-stage">
        <div className="lp-guide">
          <b className="lp-chip">{station.title}</b>
          <Guide level={level} size={96} mood={last || (ready && scene.kind !== 'talk' && scene.kind !== 'watch') ? 'celebrating' : 'happy'} className={talking ? 'lp-talking' : ''} />
          <SpeechBubble text={text(line)} voiced={!spoken || spoken.has(line)} muted={muted} onMute={mute} onReplay={() => say(line)} />
          {last && ready && (
            missed < 0
              ? <p className="lp-earned">★ Star earned!</p>
              : <button type="button" className="lp-earned" onClick={() => open(missed)}>Finish the skipped steps to earn your ★</button>
          )}
          <div className="lp-actions">
            <button type="button" className="lp-icon" disabled={index === 0} onClick={() => open(index - 1)} aria-label="Previous step"><ArrowLeft /></button>
            {!last ? (
              <button type="button" className={ready ? 'lp-next' : 'lp-skip'} onClick={() => open(index + 1)}>
                {ready ? <>Next <ArrowRight /></> : <>Skip <SkipForward /></>}
              </button>
            ) : (
              <button type="button" className="lp-next" onClick={onNextStation ?? onExit}>
                {onNextStation ? 'Next station' : 'Finish'} <ArrowRight />
              </button>
            )}
          </div>
        </div>
        <Activity key={round} scene={scene} say={say} onDone={onDone} spoken={talking && line === scene.say ? progress : null} />
      </div>
    </div>
  );
};

/** The World of Chess as six stations to play through. */
export function PlayWorld({ moduleId }: { moduleId: string }) {
  const { topic, level } = useContext(PlayContext);
  const { stations: STATIONS, hero } = topic;
  const { mod, updateMod } = useProgress();
  const nav = useNav();
  const [current, setCurrent] = useState<number | null>(null);
  const done = mod(moduleId).stations || [];
  const station = current === null ? null : STATIONS[current];
  const stationId = station?.id;

  const finish = useCallback(() => {
    if (!stationId) return;
    updateMod(moduleId, (p) => ((p.stations || []).includes(stationId) ? p : { ...p, stations: [...(p.stations || []), stationId] }));
  }, [moduleId, stationId, updateMod]);

  if (station && current !== null) {
    return (
      <StationPlayer
        key={station.id}
        station={station}
        onFinish={finish}
        onExit={() => setCurrent(null)}
        onNextStation={current < STATIONS.length - 1 ? () => setCurrent(current + 1) : undefined}
      />
    );
  }

  const count = STATIONS.filter((item) => done.includes(item.id)).length;
  return (
    <div className="lp">
      <div className="lp-hero" style={level > 1 ? ({ '--hero-from': themeStyle('learn', level)['--from' as keyof React.CSSProperties], '--hero-to': themeStyle('learn', level)['--to' as keyof React.CSSProperties] } as React.CSSProperties) : undefined}>
        <Guide level={level} size={84} mood={count === STATIONS.length ? 'celebrating' : 'happy'} />
        <div>
          <h2>{hero.title}</h2>
          <p>{hero.text}</p>
        </div>
        <div className="lp-stars" role="img" aria-label={`${count} of ${STATIONS.length} stations finished`}>
          {STATIONS.map((item, index) => (
            <span key={item.id} className={index < count ? 'won' : ''}>★</span>
          ))}
        </div>
      </div>
      <ol className="lp-map">
        {STATIONS.map((item, index) => {
          const finished = done.includes(item.id);
          return (
            <li key={item.id}>
              <button type="button" onClick={() => setCurrent(index)} style={themeStyle(item.id, level)}>
                <span className="lp-map-number">{index + 1}</span>
                {finished && <Check className="lp-map-check" aria-label="Finished" />}
                <StationArt id={item.id} level={level} />
                <span className="lp-map-title">{item.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="lp-after">
        <button type="button" className="lp-skip" onClick={() => nav.go({ step: 'notes' })}>Notes</button>
        <button type="button" className="lp-next" onClick={() => nav.go({ step: 'check' })}>Checkpoint <ArrowRight /></button>
      </div>
    </div>
  );
}
