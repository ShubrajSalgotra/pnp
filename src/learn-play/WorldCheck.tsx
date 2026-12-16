import React, { useCallback, useContext, useState } from 'react';
import { ArrowLeft, ArrowRight, SkipForward } from 'lucide-react';
import { useProgress } from '../pawnsposes-ai/lib/progress';
import { useNav } from '../pawnsposes-ai/lib/nav';
import { Activity } from './Activity';
import { useVoice } from './useVoice';
import { Guide } from './guides';
import { PlayContext, useText } from './context';
import { Trophy, themeStyle } from './art';
import { SpeechBubble } from './SpeechBubble';
import { useArrowKeys } from './useArrowKeys';
import './learn-play.css';

/** Eight questions on the board; six right passes the topic. */
export function WorldCheck({ moduleId }: { moduleId: string }) {
  const { topic, level, spoken } = useContext(PlayContext);
  const { exam: EXAM, pass: EXAM_PASS } = topic;
  const text = useText();
  const { updateMod } = useProgress();
  const nav = useNav();
  const [index, setIndex] = useState(-1);
  const [attempt, setAttempt] = useState(0);
  const [results, setResults] = useState<Record<number, boolean>>({});
  const { line, talking, progress, muted, say, mute } = useVoice('examStart');
  const score = Object.values(results).filter(Boolean).length;

  const onDone = useCallback((right: boolean) => setResults((all) => (index in all ? all : { ...all, [index]: right })), [index]);

  const open = (next: number) => {
    setIndex(next);
    if (next < 0) return;
    if (next < EXAM.length) {
      // Going back to an answered question tells the answer again.
      if (next in results) say(results[next] ? 'examRight' : EXAM[next].why ?? 'examNo');
      else say(EXAM[next].say);
      return;
    }
    const passed = score >= EXAM_PASS;
    if (passed) updateMod(moduleId, (p) => ({ ...p, pass: true }));
    say(passed ? 'examPass' : 'examFail');
  };

  const restart = () => {
    setResults({});
    setAttempt((value) => value + 1);
    setIndex(-1);
  };

  useArrowKeys(
    () => index >= 0 && open(index - 1),
    () => index < EXAM.length && open(index + 1)
  );

  if (index < 0 || index >= EXAM.length) {
    const finished = index >= EXAM.length;
    return (
      <div className="lp">
        <div className="lp-start">
          <div className="lp-start-art">
            <Trophy won={finished && score >= EXAM_PASS} />
            <Guide level={level} size={110} mood={finished && score >= EXAM_PASS ? 'celebrating' : 'happy'} />
          </div>
          <h2>{finished ? `${score} of ${EXAM.length}` : 'Checkpoint'}</h2>
          <p>{text(finished ? (score >= EXAM_PASS ? 'examPass' : 'examFail') : 'examStart')}</p>
          {finished ? (
            <div className="lp-actions">
              <button type="button" className="lp-icon" onClick={() => open(EXAM.length - 1)} aria-label="Previous question"><ArrowLeft /></button>
              <button type="button" className="lp-skip" onClick={restart}>Try again</button>
              <button type="button" className="lp-next" onClick={() => nav.go({ step: 'lesson' })}>Back to stations</button>
            </div>
          ) : (
            <button type="button" className="lp-next" onClick={() => open(0)}>Start <ArrowRight /></button>
          )}
        </div>
      </div>
    );
  }

  const answered = index in results;
  return (
    <div className="lp lp-scene exam" style={level > 1 ? themeStyle('r3', level) : undefined}>
      <div className="lp-top">
        <b className="lp-count">{index + 1} / {EXAM.length}</b>
        <div className="lp-steps" aria-hidden="true">
          {EXAM.map((_, step) => (
            <span key={step} className={step in results ? (results[step] ? 'right' : 'wrong') : ''} />
          ))}
        </div>
      </div>
      <div className="lp-stage">
        <div className="lp-guide">
          <b className="lp-chip">Checkpoint</b>
          <Guide level={level} size={96} mood={answered && results[index] ? 'celebrating' : 'happy'} className={talking ? 'lp-talking' : ''} />
          <SpeechBubble text={text(line)} voiced={!spoken || spoken.has(line)} tone={answered && level > 1 ? (results[index] ? 'right' : 'wrong') : undefined} muted={muted} onMute={mute} onReplay={() => say(line)} />
          <div className="lp-actions">
            <button type="button" className="lp-icon" disabled={index === 0} onClick={() => open(index - 1)} aria-label="Previous question"><ArrowLeft /></button>
            <button type="button" className={answered ? 'lp-next' : 'lp-skip'} onClick={() => open(index + 1)}>
              {answered ? <>Next <ArrowRight /></> : <>Skip <SkipForward /></>}
            </button>
          </div>
        </div>
        <Activity key={`${attempt}-${index}`} exam review={answered} scene={EXAM[index]} say={say} onDone={onDone} spoken={talking && line === EXAM[index].say ? progress : null} />
      </div>
    </div>
  );
}
