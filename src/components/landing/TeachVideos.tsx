import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { STEPS } from './landingContent';

const WIDE = '(min-width: 1024px)';

/**
 * Three lesson clips for each "how we teach" step. Wide screens play all three;
 * phones play only the one in front. Tapping a clip turns its sound on.
 */
export const TeachVideos: React.FC<{ active: number }> = ({ active }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  const [front, setFront] = useState(1);
  const [sound, setSound] = useState<string | null>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(box);
    const query = window.matchMedia(WIDE);
    const update = () => setWide(query.matches);
    query.addEventListener?.('change', update);
    return () => {
      observer.disconnect();
      query.removeEventListener?.('change', update);
    };
  }, []);

  // A new step starts quiet, with its middle clip in front.
  useEffect(() => {
    setFront(1);
    setSound(null);
  }, [active]);

  useEffect(() => {
    boxRef.current?.querySelectorAll('video').forEach((video) => {
      const playing = inView && video.dataset.step === String(active) && (wide || video.dataset.index === String(front));
      video.muted = !playing || video.dataset.file !== sound;
      if (playing) video.play()?.catch(() => {});
      else video.pause();
    });
  }, [active, front, inView, sound, wide]);

  const choose = (index: number, file: string) => {
    if (!wide && index !== front) {
      setFront(index);
      setSound(null);
    } else {
      setSound((current) => (current === file ? null : file));
    }
  };

  return (
    <div ref={boxRef} className="teach">
      {STEPS.map((step, stepIndex) => (
        <div key={step.title} className={`teach-set ${stepIndex === active ? 'is-active' : ''}`}>
          {step.clips.map((clip, index) => (
            <button
              key={clip.file}
              type="button"
              className={`teach-card ${index === front ? 'is-front' : ''}`}
              onClick={() => choose(index, clip.file)}
              aria-label={`${clip.label}: ${sound === clip.file ? 'turn sound off' : 'play with sound'}`}
            >
              <video
                data-step={stepIndex}
                data-index={index}
                data-file={clip.file}
                poster={`/video/${clip.file}.webp`}
                preload="none"
                muted
                loop
                playsInline
              >
                <source src={`/video/${clip.file}.webm`} type="video/webm" />
                <source src={`/video/${clip.file}.mp4`} type="video/mp4" />
              </video>
              <span>
                {sound === clip.file ? <Volume2 /> : <VolumeX />}
                {clip.label}
              </span>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
};
