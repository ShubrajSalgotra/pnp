# Learn Section (`/learn`)

## What it is
Learning path, lessons, board examples, notes, practice puzzles, checkpoint, placement test,
my puzzles and repertoire. Open to everyone. Entry points: **Start learning** on the landing
hero (replaced "Start free analysis") and **Learn** in the logged-out navbar.

## Files
- `src/pawnsposes-ai/` – module copied from the supplied `study/` folder (its README documents the props).
- `src/pages/LearnPage.tsx` – route wrapper. Screen is kept in the URL hash (`#ai/...`).
- `public/stockfish/` – self-hosted Stockfish (GPL-3.0, keep `COPYING.txt` with it).

## Changes to the supplied module
- Board uses our 2D `PawnsposesPiece` (Signature set) with the Forest theme colours;
  the module's own piece file was removed. Colours are variables at the top of `pawnsposes-ai.css`.
- Headings use Manrope.
- `Set`/iterator spreads replaced with `Array.from` for the project's ES5 TypeScript target.

## Not changed
Boards on the logged-in pages are untouched; they will be redesigned later.

Progress is saved in the browser only (`localStorage`, `ppai_` keys).
