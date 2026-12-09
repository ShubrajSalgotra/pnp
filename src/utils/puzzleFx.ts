/**
 * Small effects for puzzles: a shake and phone buzz on a wrong move, and confetti plus
 * coins flying from the board to the coin counter (any element with data-coin-target).
 */

const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function buzz(element?: HTMLElement | null) {
  try {
    navigator.vibrate?.([70, 40, 70]);
  } catch {
    /* not supported */
  }
  if (!element || calm()) return;
  element.classList.remove('fx-shake');
  void element.offsetWidth; // restart the animation
  element.classList.add('fx-shake');
  window.setTimeout(() => element.classList.remove('fx-shake'), 500);
}

const COLORS = ['#e7ac20', '#1f7a4d', '#f4f1e8', '#e2574c', '#5f86a6', '#f8cc47'];

export function celebrate(origin?: HTMLElement | null, coins = 0) {
  try {
    navigator.vibrate?.(30);
  } catch {
    /* not supported */
  }
  if (!origin) return;
  const box = origin.getBoundingClientRect();
  const cx = box.left + box.width / 2;
  const cy = box.top + box.height / 2;
  const layer = document.createElement('div');
  layer.className = 'fx-layer';
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1800);

  if (!calm()) {
    // Party popper: pieces burst up and out, then fall.
    for (let i = 0; i < 46; i++) {
      const bit = document.createElement('span');
      bit.className = 'fx-confetti';
      bit.style.left = `${cx}px`;
      bit.style.top = `${cy}px`;
      bit.style.background = COLORS[i % COLORS.length];
      const angle = Math.random() * Math.PI * 2;
      const power = 120 + Math.random() * 220;
      bit.animate(
        [
          { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1 },
          {
            transform: `translate(${Math.cos(angle) * power}px, ${Math.sin(angle) * power - 80}px) rotate(${Math.random() * 720}deg)`,
            opacity: 1,
            offset: 0.55
          },
          {
            transform: `translate(${Math.cos(angle) * power * 1.2}px, ${Math.sin(angle) * power + 160}px) rotate(${Math.random() * 900}deg)`,
            opacity: 0
          }
        ],
        { duration: 1300 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }
      );
      layer.appendChild(bit);
    }
  }

  // Coins fly to the counter, then it bumps.
  const target = document.querySelector<HTMLElement>('[data-coin-target]');
  if (!target || coins <= 0) return;
  const end = target.getBoundingClientRect();
  const tx = end.left + end.width / 2 - cx;
  const ty = end.top + end.height / 2 - cy;
  const count = Math.min(8, Math.max(3, Math.round(coins / 3)));
  for (let i = 0; i < count; i++) {
    const coin = document.createElement('span');
    coin.className = 'fx-coin';
    coin.style.left = `${cx}px`;
    coin.style.top = `${cy}px`;
    const spread = (i - count / 2) * 14;
    coin.animate(
      [
        { transform: 'translate(-50%, -50%) scale(.4)', opacity: 0 },
        { transform: `translate(calc(-50% + ${spread}px), calc(-50% - 50px)) scale(1.1)`, opacity: 1, offset: 0.3 },
        { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(.6)`, opacity: 0.9 }
      ],
      { duration: 900, delay: i * 70, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }
    );
    layer.appendChild(coin);
  }
  window.setTimeout(() => {
    target.classList.remove('fx-bump');
    void target.offsetWidth;
    target.classList.add('fx-bump');
  }, 900 + count * 70);

  const plus = document.createElement('span');
  plus.className = 'fx-plus';
  plus.textContent = `+${coins}`;
  plus.style.left = `${cx}px`;
  plus.style.top = `${cy}px`;
  layer.appendChild(plus);
}
