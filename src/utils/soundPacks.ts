/** Sound packs a player can unlock. The soft default lives in hooks/useChessSounds. */

export type SoundEvent = 'move' | 'capture' | 'check' | 'success';

export interface SoundPack {
  id: string;
  name: string;
  note: string;
  coins: number;
}

export const SOUND_PACKS: SoundPack[] = [
  { id: 'classic', name: 'Soft', note: 'Gentle ticks.', coins: 0 },
  { id: 'wood', name: 'Wood clack', note: 'Like a real wooden board.', coins: 700 },
  { id: 'bubble', name: 'Bubble pop', note: 'Playful pops.', coins: 1100 },
  { id: 'arcade', name: 'Arcade', note: '8-bit game blips.', coins: 1500 },
  { id: 'magic', name: 'Magic chimes', note: 'Sparkly bells.', coins: 2000 },
];

let context: AudioContext | null = null;

const getContext = () => {
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!context) context = new Ctx();
  if (context.state === 'suspended') void context.resume();
  return context;
};

interface ToneOptions {
  type?: OscillatorType;
  volume?: number;
  delay?: number;
  slideTo?: number;
}

const tone = (frequency: number, duration: number, { type = 'sine', volume = 0.05, delay = 0, slideTo }: ToneOptions = {}) => {
  const ctx = getContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration * 0.9);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.03);
};

/** A short burst of filtered noise: the knock of a piece landing on wood. */
const knock = (frequency: number, volume: number, delay = 0) => {
  const ctx = getContext();
  if (!ctx) return;
  const length = Math.floor(ctx.sampleRate * 0.06);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2;
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  const start = ctx.currentTime + delay;
  source.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = 1.4;
  gain.gain.value = volume;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(start);
};

const PACKS: Record<string, Record<SoundEvent, () => void>> = {
  classic: {
    move: () => tone(420, 0.09, { volume: 0.03 }),
    capture: () => tone(260, 0.12, { type: 'triangle', volume: 0.04, slideTo: 180 }),
    check: () => {
      tone(540, 0.1, { volume: 0.035 });
      tone(720, 0.12, { type: 'triangle', volume: 0.03, delay: 0.07 });
    },
    success: () => [523, 659, 784].forEach((note, i) => tone(note, 0.18, { volume: 0.035, delay: i * 0.1 })),
  },
  wood: {
    move: () => {
      knock(900, 0.5);
      tone(170, 0.07, { type: 'triangle', volume: 0.06 });
    },
    capture: () => {
      knock(700, 0.7);
      knock(1100, 0.5, 0.05);
      tone(130, 0.1, { type: 'triangle', volume: 0.07 });
    },
    check: () => {
      knock(900, 0.6);
      tone(520, 0.25, { volume: 0.04, delay: 0.05 });
    },
    success: () => [523, 659, 784].forEach((note, i) => tone(note, 0.28, { volume: 0.05, delay: i * 0.1 })),
  },
  bubble: {
    move: () => tone(330, 0.09, { volume: 0.06, slideTo: 760 }),
    capture: () => {
      tone(560, 0.08, { volume: 0.06, slideTo: 240 });
      tone(300, 0.1, { volume: 0.05, slideTo: 700, delay: 0.07 });
    },
    check: () => {
      tone(400, 0.08, { volume: 0.06, slideTo: 800 });
      tone(600, 0.1, { volume: 0.06, slideTo: 1100, delay: 0.09 });
    },
    success: () => [420, 560, 700, 900].forEach((note, i) => tone(note, 0.1, { volume: 0.06, slideTo: note * 1.8, delay: i * 0.09 })),
  },
  arcade: {
    move: () => tone(660, 0.06, { type: 'square', volume: 0.03 }),
    capture: () => tone(360, 0.14, { type: 'square', volume: 0.035, slideTo: 90 }),
    check: () => {
      tone(880, 0.07, { type: 'square', volume: 0.03 });
      tone(1175, 0.09, { type: 'square', volume: 0.03, delay: 0.08 });
    },
    success: () => {
      tone(988, 0.09, { type: 'square', volume: 0.03 });
      tone(1319, 0.3, { type: 'square', volume: 0.03, delay: 0.09 });
    },
  },
  magic: {
    move: () => tone(1175, 0.18, { volume: 0.035 }),
    capture: () => [1568, 1319, 1047, 784].forEach((note, i) => tone(note, 0.16, { volume: 0.035, delay: i * 0.05 })),
    check: () => {
      tone(1175, 0.2, { volume: 0.04 });
      tone(1568, 0.3, { volume: 0.04, delay: 0.08 });
    },
    success: () => [523, 659, 784, 1047, 1319, 1568].forEach((note, i) => tone(note, 0.3, { type: 'triangle', volume: 0.04, delay: i * 0.08 })),
  },
};

/** True for packs that replace the soft default (the demo plays the default through this file too). */
export const hasPack = (id?: string) => Boolean(id && id !== 'classic' && PACKS[id]);

export const playPackSound = (id: string, event: SoundEvent) => PACKS[id]?.[event]();

