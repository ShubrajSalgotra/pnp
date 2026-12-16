import React, { useContext, useEffect } from 'react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { Board, type Arrow } from '../pawnsposes-ai/components/Board';
import { useProgress } from '../pawnsposes-ai/lib/progress';
import { useNav } from '../pawnsposes-ai/lib/nav';
import { useVoice } from './useVoice';
import { reach, toFen } from './scenes';
import { PlayContext, useText } from './context';
import { themeStyle } from './art';

import './learn-play.css';

/** The page header takes the colour of the level. */
const themeHead = (level: number) => (level > 1 ? ({ ...(themeStyle('learn', level) as object), '--hero-from': (themeStyle('learn', level) as Record<string, string>)['--from'], '--hero-to': (themeStyle('learn', level) as Record<string, string>)['--to'] } as React.CSSProperties) : undefined);

/** The notes of a topic: one clean page to scroll, a heading, a board and a few words for each idea. */
export function WorldNotes({ moduleId }: { moduleId: string }) {
  const { topic, level, spoken } = useContext(PlayContext);
  const { notes: NOTES, notesFirst } = topic;
  const text = useText();
  const { updateMod } = useProgress();
  const nav = useNav();
  const { line, talking, muted, say, mute, stop } = useVoice(notesFirst);

  useEffect(() => updateMod(moduleId, (p) => (p.notes ? p : { ...p, notes: true })), [moduleId, updateMod]);

  return (
    <div className="lp">
      <div className="lp-page">
        <header className="lp-page-head" style={themeHead(level)}>
          <h2>Notes</h2>
          <button type="button" className="lp-next" onClick={() => nav.go({ step: 'check' })}>
            Checkpoint <ArrowRight />
          </button>
        </header>
        <div className="lp-page-body">
          {NOTES.map((note, index) => {
            const ends = note.from ? note.to ?? reach(note.position, note.from) : [];
            const arrows: Arrow[] = ends.map((to) => ({ from: note.from as string, to }));
            const reading = talking && line === note.say;
            const fen = note.fen ?? toFen(note.position);
            const body = text(note.say);
            return (
              <section key={note.title} className={`${reading ? 'reading' : ''} ${note.fen || Object.keys(note.position).length ? '' : 'nopic'}`} style={themeStyle(note.theme, level)}>
                <h3>
                  <span className="lp-page-no">{index + 1}</span>
                  {note.title}
                  {(!spoken || spoken.has(note.say)) && (
                    <button
                      type="button"
                      aria-label={reading && !muted ? `Stop reading the ${note.title} note` : `Read the ${note.title} note aloud`}
                      onClick={() => {
                        if (reading && !muted) return stop();
                        mute(false);
                        say(note.say);
                      }}
                    >
                      {reading && !muted ? <VolumeX /> : <Volume2 />}
                    </button>
                  )}
                </h3>
                {(note.fen || Object.keys(note.position).length > 0) && (
                  <div className="lp-page-board">
                    <Board fen={fen} arrows={arrows} keepArrows hop={reading ? Object.keys(note.position) : []} />
                  </div>
                )}
                {body.includes('\n') ? (
                  <ul>
                    {body.split('\n').map((item) => {
                      const at = item.indexOf(': ');
                      return at > 0 && at < 30 ? <li key={item}><b>{item.slice(0, at)}:</b> {item.slice(at + 2)}</li> : <li key={item}>{item}</li>;
                    })}
                  </ul>
                ) : (
                  <p>{body}</p>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
