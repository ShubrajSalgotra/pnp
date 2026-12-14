import React, { useEffect, useRef } from 'react';
import { Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from './landingContent';

const total = ACHIEVEMENTS.length;

export const AchievementCard: React.FC<{ photo: (typeof ACHIEVEMENTS)[number] }> = ({ photo }) => (
  <div className="photo-card">
    <div className="photo-card-image">
      <img src={photo.src} alt={`${photo.name}: ${photo.achievement}`} draggable={false} decoding="async" />
    </div>
    <div className="photo-card-caption">
      <span>
        <strong>{photo.name}</strong>
        <small>{photo.achievement}</small>
      </span>
      <Trophy />
    </div>
  </div>
);

interface Pose {
  x: number; // centre, in screen pixels
  y: number;
  width: number;
  tilt: number;
  turn: number;
  opacity: number;
  shade: number;
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: Pose, b: Pose, t: number): Pose => ({
  x: lerp(a.x, b.x, t),
  y: lerp(a.y, b.y, t),
  width: lerp(a.width, b.width, t),
  tilt: lerp(a.tilt, b.tilt, t),
  turn: lerp(a.turn, b.turn, t),
  opacity: lerp(a.opacity, b.opacity, t),
  shade: lerp(a.shade, b.shade, t)
});

/** A card's place in a fanned stack that fits inside the given area. `position` may be fractional. */
const stackPose = (index: number, position: number, area: DOMRect, centreX: number, centreY: number): Pose => {
  let offset = (((index - position) % total) + total) % total;
  if (offset > total / 2) offset -= total;
  const depth = Math.abs(offset);
  const front = Math.min(area.width * 0.47, area.height * 0.68, 440);
  return {
    x: centreX + offset * front * 0.3,
    y: centreY,
    width: front * (1 - Math.min(depth, 3) * 0.1),
    tilt: offset * 2.5,
    turn: -Math.max(-2, Math.min(2, offset)) * 14,
    opacity: clamp01(2.6 - depth),
    shade: 1 - Math.min(depth, 2) * 0.12
  };
};

interface PhotoJourneyProps {
  /** Photo shown in front while the hero is on screen. */
  active: number;
  onSelect: (index: number) => void;
  heroRef: React.RefObject<HTMLDivElement | null>;
  storyRef: React.RefObject<HTMLElement | null>;
  stageRef: React.RefObject<HTMLDivElement | null>;
  storySlotRef: React.RefObject<HTMLDivElement | null>;
  gridRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * The same cards travel with the scroll: a stack in the hero, hidden during
 * "how we teach", then each one flies into its place in the achievements grid.
 */
export const PhotoJourney: React.FC<PhotoJourneyProps> = ({
  active, onSelect, heroRef, storyRef, stageRef, storySlotRef, gridRef
}) => {
  const layerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    let frame = 0;
    let last = performance.now();
    let scroll = window.scrollY;
    let carousel = activeRef.current;
    // Sideways drift of the achievement rows once the cards have landed.
    let drift = 0;
    let direction = 1;
    let holdUntil = 0;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rows = gridRef.current;
    const hold = () => { holdUntil = performance.now() + 3000; };
    const userEvents = ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'pointermove', 'keydown'];
    userEvents.forEach((name) => rows?.addEventListener(name, hold, { passive: true }));

    const render = (now: number) => {
      frame = requestAnimationFrame(render);
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;

      const layer = layerRef.current;
      const hero = heroRef.current;
      const story = storyRef.current;
      const stage = stageRef.current;
      const slot = storySlotRef.current;
      const grid = gridRef.current;
      if (!layer || !hero || !story || !stage || !slot || !grid) return;

      // Ease toward the real scroll position so mouse wheel steps become one glide.
      scroll += (window.scrollY - scroll) * (1 - Math.exp(-delta * 10));
      if (Math.abs(window.scrollY - scroll) < 0.5) scroll = window.scrollY;

      // Turn the short way round to the chosen photo; leave it at the first one once scrolled.
      const wanted = window.scrollY > 40 ? 0 : activeRef.current;
      let turnBy = (((wanted - carousel) % total) + total) % total;
      if (turnBy > total / 2) turnBy -= total;
      carousel += turnBy * (1 - Math.exp(-delta * 7));

      const screen = window.innerHeight;
      const storyTop = story.getBoundingClientRect().top + window.scrollY;
      const storyEnd = storyTop + story.offsetHeight - stage.offsetHeight;
      const gridBox = grid.getBoundingClientRect();
      const gridTop = gridBox.top + window.scrollY;
      // Stop with the heading clear of the navbar, or as close to that as the screen height allows.
      const headroom = Math.max(90, Math.min(screen - gridBox.height - 8, Math.max(240, (screen - gridBox.height) / 2)));
      const landAt = Math.max(storyEnd + 1, gridTop - headroom);

      const arriving = clamp01(scroll / Math.max(1, storyTop));
      const turning = clamp01((scroll - storyTop) / Math.max(1, storyEnd - storyTop));
      const landing = clamp01((scroll - storyEnd) / Math.max(1, landAt - storyEnd));
      const landed = landing > 0.998;

      grid.classList.toggle('is-landed', landed);
      layer.style.visibility = landed ? 'hidden' : 'visible';
      if (landed) {
        const room = grid.scrollWidth - grid.clientWidth;
        if (calm || room <= 1 || now < holdUntil) {
          drift = grid.scrollLeft;
          return;
        }
        drift = Math.min(room, Math.max(0, drift + direction * delta * 35));
        grid.scrollLeft = drift;
        if (drift >= room) direction = -1;
        if (drift <= 0) direction = 1;
        return;
      }

      const heroBox = hero.getBoundingClientRect();
      const slotBox = slot.getBoundingClientRect();
      const stageBox = stage.getBoundingClientRect();
      // Where the slot sits while the section is pinned, whether or not it is pinned right now.
      const slotX = slotBox.left + slotBox.width / 2;
      const slotY = slotBox.top - stageBox.top + slotBox.height / 2;
      const position = scroll < storyTop ? carousel * (1 - arriving) : turning * (total - 1);

      const view = grid.getBoundingClientRect();

      cardRefs.current.forEach((card, index) => {
        const target = grid.children[index] as HTMLElement | undefined;
        if (!card || !target) return;

        const inHero = stackPose(index, position, heroBox, heroBox.left + heroBox.width / 2, heroBox.top + heroBox.height / 2);
        const inStory = stackPose(index, position, slotBox, slotX, slotY);
        let pose = mix(inHero, inStory, ease(arriving));

        // Cards leave one after another.
        const own = ease(clamp01((landing - index * 0.025) / (1 - (total - 1) * 0.025)));
        if (own > 0) {
          const box = target.getBoundingClientRect();
          pose = mix(pose, {
            x: box.left + box.width / 2,
            y: box.top + box.height / 2,
            width: box.width,
            tilt: 0,
            turn: 0,
            // Cards whose place is scrolled out of sight fade away on the way there.
            opacity: clamp01((Math.min(box.right, view.right) - Math.max(box.left, view.left)) / box.width),
            shade: 1
          }, own);
        }

        const base = card.offsetWidth;
        card.style.transform =
          `translate3d(${pose.x - base / 2}px, ${pose.y - card.offsetHeight / 2}px, 0) ` +
          `perspective(1400px) rotateY(${pose.turn}deg) rotateZ(${pose.tilt}deg) scale(${pose.width / base})`;
        // Cards belong to the hero and the achievements grid only, not "how we teach".
        const shown = pose.opacity * Math.max(clamp01(1 - arriving * 1.6), clamp01(own * 1.6));
        card.style.opacity = String(shown);
        card.style.filter = pose.shade < 0.995 ? `brightness(${pose.shade})` : '';
        card.style.zIndex = String(Math.round(pose.width * 10));
        card.style.pointerEvents = arriving < 0.05 && pose.opacity > 0.5 ? 'auto' : 'none';
      });
    };

    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      userEvents.forEach((name) => rows?.removeEventListener(name, hold));
    };
  }, [heroRef, storyRef, stageRef, storySlotRef, gridRef]);

  return (
    <div ref={layerRef} className="photo-layer" aria-hidden="true">
      {ACHIEVEMENTS.map((photo, index) => (
        <div
          key={photo.src}
          ref={(node) => { cardRefs.current[index] = node; }}
          className="photo-flyer"
          onClick={() => onSelect(index)}
        >
          <AchievementCard photo={photo} />
        </div>
      ))}
    </div>
  );
};
