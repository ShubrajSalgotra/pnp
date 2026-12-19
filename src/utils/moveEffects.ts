/** Little celebrations that burst from a move. They are plain DOM particles, so they work over any board. */

export interface MoveEffect {
  id: string;
  name: string;
  note: string;
  coins: number;
}

export const MOVE_EFFECTS: MoveEffect[] = [
  { id: 'none', name: 'Off', note: 'No effects.', coins: 0 },
  { id: 'stars', name: 'Star burst', note: 'Stars pop out of a capture.', coins: 1200 },
  { id: 'confetti', name: 'Confetti', note: 'Party confetti on captures and wins.', coins: 1600 },
  { id: 'fireworks', name: 'Fireworks', note: 'Colourful fireworks pop on a capture.', coins: 2200 },
  { id: 'fire', name: 'Flames', note: 'Flames rise from a capture.', coins: 2600 },
];

const COLOURS = ['#ff5a8a', '#ffb020', '#2fbf71', '#3a86e0', '#a35be0', '#ffd93b'];

let last = { x: 0, y: 0, at: 0 };
if (typeof window !== 'undefined') {
  window.addEventListener('pointerup', (event) => (last = { x: event.clientX, y: event.clientY, at: Date.now() }), true);
}

const spawn = (style: Partial<CSSStyleDeclaration>, text?: string) => {
  const node = document.createElement('div');
  Object.assign(node.style, { position: 'fixed', pointerEvents: 'none', zIndex: '9999', left: '0', top: '0', willChange: 'transform, opacity' }, style);
  if (text) node.textContent = text;
  document.body.appendChild(node);
  return node;
};

const fly = (node: HTMLElement, from: { x: number; y: number }, by: { x: number; y: number; spin?: number }, ms: number, grow = 1) => {
  const animation = node.animate(
    [
      { transform: `translate(${from.x}px, ${from.y}px) scale(0.4) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${from.x + by.x}px, ${from.y + by.y}px) scale(${grow}) rotate(${by.spin || 0}deg)`, opacity: 0 },
    ],
    { duration: ms, easing: 'cubic-bezier(0.15, 0.7, 0.3, 1)', fill: 'forwards' }
  );
  animation.onfinish = () => node.remove();
};

/** Bursts an effect. `big` is for a win; without an origin it uses the last click, or the middle of the screen. */
export function playMoveEffect(effect: string | undefined, big = false, origin?: { x: number; y: number }) {
  if (!effect || effect === 'none' || typeof document === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const recent = Date.now() - last.at < 2000;
  const from = origin || (recent ? { x: last.x, y: last.y } : { x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const count = big ? 56 : 26;

  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const reach = (big ? 260 : 150) * (0.5 + Math.random() * 0.8);
    if (effect === 'stars') {
      const node = spawn({ fontSize: `${22 + Math.random() * 20}px`, lineHeight: '1' }, Math.random() > 0.5 ? '⭐' : '✨');
      fly(node, from, { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach, spin: 180 }, 1100 + Math.random() * 500, 1.5);
    } else if (effect === 'confetti') {
      const node = spawn({ width: '11px', height: '16px', borderRadius: '3px', background: COLOURS[i % COLOURS.length] });
      fly(node, from, { x: Math.cos(angle) * reach, y: Math.sin(angle) * reach + 60, spin: 540 }, 1400 + Math.random() * 700);
    } else if (effect === 'fire') {
      const node = spawn({ fontSize: `${26 + Math.random() * 26}px`, lineHeight: '1' }, i % 5 === 0 ? '✨' : '🔥');
      fly(node, { x: from.x + (Math.random() - 0.5) * 80, y: from.y + 10 }, { x: (Math.random() - 0.5) * 60, y: -(100 + Math.random() * (big ? 260 : 150)) }, 1000 + Math.random() * 600, 1.5);
    } else if (effect === 'fireworks') {
      // Three bursts a moment apart, each a ring of glowing sparks.
      if (i >= (big ? 3 : 2)) continue;
      window.setTimeout(() => {
        const centre = { x: from.x + (Math.random() - 0.5) * 120, y: from.y - Math.random() * 90 };
        const colour = COLOURS[Math.floor(Math.random() * COLOURS.length)];
        for (let spark = 0; spark < 22; spark += 1) {
          const direction = (spark / 22) * Math.PI * 2;
          const distance = (big ? 150 : 110) * (0.75 + Math.random() * 0.4);
          const dot = spawn({ width: '10px', height: '10px', borderRadius: '50%', background: colour, boxShadow: `0 0 14px 4px ${colour}` });
          fly(dot, centre, { x: Math.cos(direction) * distance, y: Math.sin(direction) * distance + 40 }, 1300 + Math.random() * 400, 1.1);
        }
      }, i * 260);
    }
  }
}
