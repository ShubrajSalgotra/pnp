import React from 'react';
import { RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface SpeechBubbleProps {
  text: string;
  muted: boolean;
  onMute: (muted: boolean) => void;
  onReplay: () => void;
  /** False when this line has no recording: the sound buttons are left out. */
  voiced?: boolean;
  /** Checkpoint: the answer was right or wrong. */
  tone?: 'right' | 'wrong';
}

/** What Pip is saying, with buttons to silence the voice or hear the line again. */
export const SpeechBubble: React.FC<SpeechBubbleProps> = ({ text, muted, onMute, onReplay, voiced = true, tone }) => (
  <div className={`${text.length > 130 ? 'lp-say long' : 'lp-say'}${tone ? ` ${tone}` : ''}`} data-tone={tone}>
    <p aria-live="polite">{text}</p>
    {voiced && (
    <div className="lp-say-tools">
      <button
        type="button"
        className={muted ? 'off' : ''}
        aria-pressed={muted}
        aria-label={muted ? 'Turn the sound on' : 'Turn the sound off'}
        title={muted ? 'Sound is off' : 'Sound is on'}
        onClick={() => {
          onMute(!muted);
          // Unmuting reads the line again, so nothing is missed.
          if (muted) onReplay();
        }}
      >
        {muted ? <VolumeX /> : <Volume2 />}
      </button>
      <button type="button" aria-label="Hear it again" title="Hear it again" disabled={muted} onClick={onReplay}>
        <RotateCcw />
      </button>
    </div>
    )}
  </div>
);
