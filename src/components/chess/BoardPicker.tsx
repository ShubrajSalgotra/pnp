import React, { useEffect, useRef, useState } from 'react';
import { Check, Lock, Palette, Play } from 'lucide-react';
import { useBoardPrefs, type BoardPrefs } from './boardStyle';
import { BOARD_THEMES, CUSTOM_BOARD_COINS, buildCustomBoard, findBoardTheme, type BoardTheme } from './boardThemes';
import { PawnsposesPiece, PIECE_SETS, type PieceCode, type PieceEffect, type PieceSetId } from './PawnsposesPiece';
import { BUNDLES, FRAME_INSET, FRAME_STYLES, PIECE_EFFECTS, PIECE_PALETTES, PIECE_SET_COINS, findPalette, frameBackground } from './boardDesigns';
import { SOUND_PACKS, playPackSound, type SoundEvent } from '../../utils/soundPacks';
import { MOVE_EFFECTS, playMoveEffect } from '../../utils/moveEffects';
import { useCoins } from '../../hooks/useCoins';

const LIGHT_SWATCHES = ['#ffffff', '#fff3bf', '#ffe4ef', '#ffe9c7', '#f3e5ff', '#e6f3ff', '#e8f3d6', '#e3f6f1', '#f0dfc0', '#e7e5e0', '#fbe3e6', '#d9e2ec'];
const DARK_SWATCHES = ['#3d7555', '#ec7fa9', '#e8a317', '#a56ee0', '#4a63c9', '#3f8f4f', '#5fb3a0', '#e0524d', '#a97a55', '#807d77', '#d35b4a', '#2f6f8f'];
const FRAME_SWATCHES = ['#143524', '#4a2f1f', '#1d3448', '#262522', '#5a1f35', '#3b2a6b', '#6b3a12', '#0f172a'];

const BACK: PieceCode[] = ['br', 'bn', 'bb', 'bq', 'bk', 'bb', 'bn', 'br'];
const FRONT: PieceCode[] = ['wr', 'wn', 'wb', 'wq', 'wk', 'wb', 'wn', 'wr'];
const START_ROWS: (PieceCode | null)[] = [...BACK, ...Array<PieceCode>(8).fill('bp'), ...Array<null>(32).fill(null), ...Array<PieceCode>(8).fill('wp'), ...FRONT];

interface Mover {
  id: number;
  code: PieceCode;
  row: number;
  col: number;
  gone: boolean;
}

const startPieces = (): Mover[] =>
  START_ROWS.flatMap((code, index) => (code ? [{ id: index, code, row: Math.floor(index / 8), col: index % 8, gone: false }] : []));

const square = (name: string) => ({ col: 'abcdefgh'.indexOf(name[0]), row: 8 - Number(name[1]) });

/** A short game for the preview board: 1.e4 d5 2.exd5 Qxd5 3.Nc3 Qe5+, so every sound and effect shows. */
const DEMO: { from: string; to: string; event: SoundEvent }[] = [
  { from: 'e2', to: 'e4', event: 'move' },
  { from: 'd7', to: 'd5', event: 'move' },
  { from: 'e4', to: 'd5', event: 'capture' },
  { from: 'd8', to: 'd5', event: 'capture' },
  { from: 'b1', to: 'c3', event: 'move' },
  { from: 'd5', to: 'e5', event: 'check' },
];
const STEP_MS = 1100;

const heading = 'mb-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-white/50';

/** What a player is looking at before they own it. */
interface Peek {
  id?: string;
  label: string;
  cost: number;
  patch: Partial<BoardPrefs>;
}

interface PreviewProps {
  theme: BoardTheme;
  pieceSet: PieceSetId;
  palette?: string;
  effect?: PieceEffect;
  frameStyle?: string;
  pieces: Mover[];
}

/** The whole board as it will look in games. Pieces slide when the demo plays. */
const Preview = React.forwardRef<HTMLDivElement, PreviewProps>(({ theme, pieceSet, palette: paletteId, effect, frameStyle, pieces }, gridRef) => {
  const palette = findPalette(paletteId);
  return (
    <div
      className="w-full rounded-2xl shadow-xl"
      style={
        {
          background: frameBackground(frameStyle, theme.frame),
          padding: `${FRAME_INSET * 100}%`,
          '--pnp-white': palette.white || theme.whitePiece,
          '--pnp-black': palette.black || theme.blackPiece,
          '--pnp-ink': palette.ink || theme.ink,
        } as React.CSSProperties
      }
    >
      <div ref={gridRef} className="relative overflow-hidden rounded-md">
        <div className="grid grid-cols-8">
          {Array.from({ length: 64 }, (_, index) => (
            <div key={index} className="aspect-square" style={{ backgroundColor: (index + Math.floor(index / 8)) % 2 === 1 ? theme.dark : theme.light }} />
          ))}
        </div>
        {pieces.map((piece) => (
          <div
            key={piece.id}
            className="pointer-events-none absolute flex items-center justify-center"
            style={{
              width: '12.5%',
              height: '12.5%',
              left: `${piece.col * 12.5}%`,
              top: `${piece.row * 12.5}%`,
              opacity: piece.gone ? 0 : 1,
              transform: piece.gone ? 'scale(0.3) rotate(25deg)' : undefined,
              transition: 'left 0.55s ease, top 0.55s ease, opacity 0.35s ease, transform 0.35s ease',
              zIndex: piece.gone ? 1 : 2,
            }}
          >
            <PawnsposesPiece piece={piece.code} set={pieceSet} effect={effect} className="h-[90%] w-[90%]" />
          </div>
        ))}
      </div>
    </div>
  );
});
Preview.displayName = 'Preview';

const Swatches: React.FC<{ label: string; colors: string[]; value: string; onPick: (color: string) => void }> = ({ label, colors, value, onPick }) => (
  <div>
    <p className="mb-1.5 text-xs font-bold text-slate-600 dark:text-white/65">{label}</p>
    <div className="flex flex-wrap items-center gap-1.5">
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          aria-label={`${label} ${color}`}
          aria-pressed={value.toLowerCase() === color}
          onClick={() => onPick(color)}
          className={`h-7 w-7 rounded-full border-2 transition ${value.toLowerCase() === color ? 'border-slate-900 dark:border-white' : 'border-white/70 shadow ring-1 ring-black/10'}`}
          style={{ background: color }}
        />
      ))}
      <label className="relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-dashed border-slate-400 text-slate-500" title="Pick any colour">
        <Palette className="h-3.5 w-3.5" />
        <input type="color" value={value} onChange={(event) => onPick(event.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label={`${label}, any colour`} />
      </label>
    </div>
  </div>
);

const Group: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div>
    <p className={heading}>{title}</p>
    <div className="flex flex-wrap gap-1.5">{children}</div>
  </div>
);

/** One choice that can be bought: shows its price while locked, and picking a locked one previews it. */
const Chip: React.FC<{ label: string; coins: number; owned: number; selected: boolean; peeking: boolean; onPick: () => void; swatch?: string[] }> = ({ label, coins, owned, selected, peeking, onPick, swatch }) => {
  const locked = coins > owned;
  return (
    <button
      type="button"
      aria-pressed={selected || peeking}
      aria-label={locked ? `${label}, locked, ${coins} coins. Preview` : label}
      onClick={onPick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
        selected
          ? 'border-primary-700 bg-primary-700 text-white'
          : peeking
            ? 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-400/15 dark:text-amber-100'
            : locked
              ? 'border-slate-200 text-slate-500 hover:border-amber-300 dark:border-white/10 dark:text-white/50'
              : 'border-slate-200 text-slate-700 hover:border-primary-600 dark:border-white/15 dark:text-white/75'
      }`}
    >
      {swatch && (
        <span className="flex" aria-hidden="true">
          {swatch.map((color) => (
            <span key={color} className="-mr-1 h-3.5 w-3.5 rounded-full ring-1 ring-black/20" style={{ background: color }} />
          ))}
        </span>
      )}
      {label}
      {locked && (
        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold">
          <Lock className="h-2.5 w-2.5" />
          {coins}
        </span>
      )}
    </button>
  );
};

const TABS = [
  { id: 'sets', label: 'Full looks' },
  { id: 'colours', label: 'Colours' },
  { id: 'pieces', label: 'Pieces' },
  { id: 'frame', label: 'Frame' },
  { id: 'fun', label: 'Sound & fun' },
] as const;
type TabId = (typeof TABS)[number]['id'];

/** Boards, pieces, frames, sounds and effects to unlock with coins, with a live preview board. */
const BoardPicker: React.FC = () => {
  const { prefs, setPrefs } = useBoardPrefs();
  const coins = useCoins();
  const [tab, setTab] = useState<TabId>('sets');
  const [peek, setPeek] = useState<Peek | null>(null);
  const [building, setBuilding] = useState(false);
  const [pieces, setPieces] = useState<Mover[]>(startPieces);
  const saved = prefs.customBoard || { light: '#fff3bf', dark: '#ec7fa9', frame: '#5a1f35' };
  const [draft, setDraft] = useState(saved);
  const gridRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const view = { ...prefs, ...(peek?.patch || {}) };
  const theme = building ? buildCustomBoard(draft.light, draft.dark, draft.frame) : findBoardTheme(view.boardTheme, view.customBoard);
  const next = BOARD_THEMES.filter((item) => item.coins > coins).sort((a, b) => a.coins - b.coins)[0];
  const builderOpen = coins >= CUSTOM_BOARD_COINS;

  const stopDemo = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };
  useEffect(() => stopDemo, []);

  /** Plays a short game on the preview board, with the chosen sound and effect on each move. */
  const watch = (sound?: string, effect?: string) => {
    stopDemo();
    setPieces(startPieces());
    const pack = sound || 'classic';
    DEMO.forEach((step, index) => {
      timers.current.push(
        window.setTimeout(() => {
          const to = square(step.to);
          const from = square(step.from);
          setPieces((current) =>
            current.map((piece) => {
              if (!piece.gone && piece.row === from.row && piece.col === from.col) return { ...piece, row: to.row, col: to.col };
              if (step.event === 'capture' && !piece.gone && piece.row === to.row && piece.col === to.col) return { ...piece, gone: true };
              return piece;
            })
          );
          // The sound and effect land as the piece arrives.
          timers.current.push(
            window.setTimeout(() => {
              playPackSound(pack, step.event);
              const box = gridRef.current?.getBoundingClientRect();
              if (box && step.event !== 'move') playMoveEffect(effect, false, { x: box.left + ((to.col + 0.5) * box.width) / 8, y: box.top + ((to.row + 0.5) * box.height) / 8 });
            }, 450)
          );
        }, index * STEP_MS)
      );
    });
    timers.current.push(
      window.setTimeout(() => {
        playPackSound(pack, 'success');
        const box = gridRef.current?.getBoundingClientRect();
        if (box) playMoveEffect(effect, true, { x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }, DEMO.length * STEP_MS + 500)
    );
    timers.current.push(window.setTimeout(() => setPieces(startPieces()), DEMO.length * STEP_MS + 2600));
  };

  /** Uses a choice the player owns, or shows it on the board so they can see what they are earning. */
  const pick = (cost: number, label: string, patch: Partial<BoardPrefs>, id?: string) => {
    setBuilding(false);
    if (patch.soundPack || patch.moveEffect) watch(patch.soundPack ?? view.soundPack, patch.moveEffect ?? view.moveEffect);
    if (cost > coins) {
      setPeek({ id, label, cost, patch });
      return;
    }
    setPeek(null);
    setPrefs(patch);
  };

  const isPeeking = (key: keyof BoardPrefs, value: string) => peek?.patch[key] === value;
  const owns = (key: keyof BoardPrefs, value: string, fallback: string) => !peek && (prefs[key] || fallback) === value;

  return (
    <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)] lg:gap-10">
      <div className="min-w-0 lg:sticky lg:top-20 lg:self-start">
        <div className="mx-auto w-full" style={{ maxWidth: 'min(100%, calc(100dvh - 16rem))', minWidth: '16rem' }}>
          <Preview ref={gridRef} theme={theme} pieceSet={view.pieceSet} palette={view.piecePalette} effect={view.pieceEffect} frameStyle={view.frameStyle} pieces={pieces} />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => watch(view.soundPack, view.moveEffect)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-800"
          >
            <Play className="h-3.5 w-3.5" />
            Watch it play
          </button>
          {peek ? (
            <span role="status" className="flex flex-1 items-center justify-between gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-400/10 dark:text-amber-100">
              <span>
                <b>{peek.label}</b> unlocks at {peek.cost} coins. <b>{peek.cost - coins}</b> to go!
              </span>
              <button type="button" onClick={() => setPeek(null)} className="shrink-0 cursor-pointer rounded-lg border border-amber-300 px-2 py-0.5 font-bold hover:bg-amber-100 dark:border-amber-400/40">
                Back
              </button>
            </span>
          ) : (
            <span className="text-xs text-slate-500 dark:text-white/50">Used on every board in the app.</span>
          )}
        </div>
      </div>

      <div className="min-w-0 space-y-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 font-extrabold tabular-nums text-amber-800 ring-1 ring-amber-300">
              <span aria-hidden="true">🪙</span>
              {coins}
            </span>
            <span className="text-xs text-slate-500 dark:text-white/55">Solve puzzles to earn coins. Tap anything locked to try it on the board.</span>
          </div>
          {next && (
            <div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10" aria-hidden="true">
                <div className="h-full rounded-full bg-amber-400" style={{ width: `${Math.min(100, (coins / next.coins) * 100)}%` }} />
              </div>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-white/50">
                Next colour board: {next.name}, {next.coins - coins} coins to go
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1 rounded-full bg-slate-100 p-1 dark:bg-white/10" role="tablist" aria-label="Board options">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`flex-1 cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition ${
                tab === item.id ? 'bg-white text-slate-900 shadow dark:bg-slate-800 dark:text-white' : 'text-slate-500 hover:text-slate-900 dark:text-white/55 dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === 'sets' && (
          <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label="Full looks">
            {BUNDLES.map((bundle) => {
              const locked = bundle.coins > coins;
              const mine = !peek && Object.entries(bundle.patch).every(([key, value]) => (prefs[key as keyof BoardPrefs] || (key === 'pieceEffect' ? 'none' : key === 'piecePalette' ? 'board' : '')) === value);
              const base = findBoardTheme(bundle.patch.boardTheme);
              return (
                <button
                  key={bundle.id}
                  type="button"
                  onClick={() => pick(bundle.coins, bundle.name, bundle.patch, bundle.id)}
                  aria-pressed={mine || peek?.id === bundle.id}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition ${
                    mine ? 'border-slate-900 dark:border-white' : peek?.id === bundle.id ? 'border-amber-400' : 'border-slate-200 hover:border-slate-300 dark:border-white/10'
                  }`}
                >
                  <span
                    className="h-14 w-14 shrink-0 rounded-lg"
                    style={{ background: `conic-gradient(${base.dark} 25%, ${base.light} 0 50%, ${base.dark} 0 75%, ${base.light} 0)`, boxShadow: `0 0 0 4px transparent, 0 0 0 5px rgba(0,0,0,0.08)`, outline: `5px solid ${bundle.patch.frameStyle === 'wood' ? '#9a6232' : bundle.patch.frameStyle === 'gold' ? '#d4a52e' : base.frame}`, outlineOffset: '-1px' }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-slate-900 dark:text-white">{bundle.name}</span>
                    <span className="block text-[11px] leading-snug text-slate-500 dark:text-white/55">{bundle.note}</span>
                  </span>
                  <span className="shrink-0 text-xs font-bold">
                    {mine ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : locked ? (
                      <span className="inline-flex items-center gap-0.5 text-slate-500">
                        <Lock className="h-3 w-3" />
                        {bundle.coins}
                      </span>
                    ) : (
                      <span className="text-primary-700 dark:text-primary-300">Use</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {tab === 'colours' && (
          <div className="space-y-4">
            <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Board colours">
              {BOARD_THEMES.map((item) => {
                const locked = item.coins > coins;
                const selected = !peek && !building && theme.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => pick(item.coins, item.name, { boardTheme: item.id })}
                    aria-pressed={selected || isPeeking('boardTheme', item.id)}
                    aria-label={locked ? `${item.name}, locked, ${item.coins} coins. Preview` : item.name}
                    className={`relative rounded-xl border-2 p-1 text-left transition ${
                      selected ? 'border-slate-900 dark:border-white' : isPeeking('boardTheme', item.id) ? 'border-amber-400' : 'border-transparent hover:border-slate-300 dark:hover:border-white/30'
                    }`}
                  >
                    <span className="block aspect-square rounded-lg" style={{ background: `conic-gradient(${item.dark} 25%, ${item.light} 0 50%, ${item.dark} 0 75%, ${item.light} 0)` }} />
                    <span className="mt-1 block truncate text-[11px] font-bold text-slate-700 dark:text-white/80">{item.name}</span>
                    {locked ? (
                      <span className="absolute right-1.5 top-1.5 inline-flex items-center gap-0.5 rounded-full bg-slate-900/85 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        <Lock className="h-2.5 w-2.5" />
                        {item.coins}
                      </span>
                    ) : selected ? (
                      <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                        <Check className="h-3 w-3" />
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-slate-200 p-3 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  if (!builderOpen) {
                    setPeek({ label: 'Make your own board', cost: CUSTOM_BOARD_COINS, patch: { boardTheme: 'custom', customBoard: draft } });
                    return;
                  }
                  setPeek(null);
                  setDraft(saved);
                  setBuilding((open) => !open);
                }}
                className="flex w-full cursor-pointer items-center justify-between gap-2 text-left"
              >
                <span className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <Palette className="h-4 w-4" />
                  Make your own board
                  <span className="hidden text-xs font-medium text-slate-500 dark:text-white/50 sm:inline">any colours you like</span>
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-white/55">
                  {builderOpen ? (
                    building ? 'Close' : 'Open'
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Lock className="h-3 w-3" />
                      {CUSTOM_BOARD_COINS}
                    </span>
                  )}
                </span>
              </button>
              {building && builderOpen && (
                <div className="mt-3 space-y-3">
                  <Swatches label="Light squares" colors={LIGHT_SWATCHES} value={draft.light} onPick={(light) => setDraft((current) => ({ ...current, light }))} />
                  <Swatches label="Dark squares" colors={DARK_SWATCHES} value={draft.dark} onPick={(dark) => setDraft((current) => ({ ...current, dark }))} />
                  <Swatches label="Frame colour" colors={FRAME_SWATCHES} value={draft.frame} onPick={(frame) => setDraft((current) => ({ ...current, frame }))} />
                  <button
                    type="button"
                    onClick={() => {
                      setPrefs({ boardTheme: 'custom', customBoard: draft });
                      setBuilding(false);
                    }}
                    className="h-10 w-full cursor-pointer rounded-xl bg-primary-700 text-sm font-bold text-white transition hover:bg-primary-800"
                  >
                    Use this board
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === 'pieces' && (
          <div className="space-y-4">
            <Group title="Piece colours">
              {PIECE_PALETTES.map((item) => (
                <Chip
                  key={item.id}
                  label={item.name}
                  coins={item.coins}
                  owned={coins}
                  selected={owns('piecePalette', item.id, 'board')}
                  peeking={isPeeking('piecePalette', item.id)}
                  swatch={item.white && item.black ? [item.white, item.black] : undefined}
                  onPick={() => pick(item.coins, item.name, { piecePalette: item.id })}
                />
              ))}
            </Group>
            <Group title="Piece shape">
              {PIECE_SETS.map((item) => (
                <Chip key={item.id} label={item.name} coins={PIECE_SET_COINS[item.id]} owned={coins} selected={owns('pieceSet', item.id, 'signature')} peeking={isPeeking('pieceSet', item.id)} onPick={() => pick(PIECE_SET_COINS[item.id], item.name, { pieceSet: item.id })} />
              ))}
            </Group>
            <Group title="Piece finish">
              {PIECE_EFFECTS.map((item) => (
                <Chip key={item.id} label={item.name} coins={item.coins} owned={coins} selected={owns('pieceEffect', item.id, 'none')} peeking={isPeeking('pieceEffect', item.id)} onPick={() => pick(item.coins, item.name, { pieceEffect: item.id })} />
              ))}
            </Group>
          </div>
        )}

        {tab === 'frame' && (
          <div className="space-y-4">
            <Group title="Border look">
              {FRAME_STYLES.map((item) => (
                <Chip key={item.id} label={item.name} coins={item.coins} owned={coins} selected={owns('frameStyle', item.id, 'plain')} peeking={isPeeking('frameStyle', item.id)} onPick={() => pick(item.coins, `${item.name} border`, { frameStyle: item.id })} />
              ))}
            </Group>
            <p className="text-xs text-slate-500 dark:text-white/50">Want the whole board in wood? Try the Wooden board in Full looks.</p>
          </div>
        )}

        {tab === 'fun' && (
          <div className="space-y-4">
            <Group title="Sounds">
              {SOUND_PACKS.map((item) => (
                <Chip key={item.id} label={item.name} coins={item.coins} owned={coins} selected={owns('soundPack', item.id, 'classic')} peeking={isPeeking('soundPack', item.id)} onPick={() => pick(item.coins, item.name, { soundPack: item.id })} />
              ))}
            </Group>
            <Group title="Move effects">
              {MOVE_EFFECTS.map((item) => (
                <Chip key={item.id} label={item.name} coins={item.coins} owned={coins} selected={owns('moveEffect', item.id, 'none')} peeking={isPeeking('moveEffect', item.id)} onPick={() => pick(item.coins, item.name, { moveEffect: item.id })} />
              ))}
            </Group>
            <p className="text-xs text-slate-500 dark:text-white/50">Tap one and watch the board play a short game with it.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BoardPicker;
