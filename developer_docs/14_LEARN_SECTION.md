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

## Update: level picker, board arrows, mobile bar
- Learning path: pick one of 4 levels, then follow its numbered steps (`views/PathView.tsx`).
- Board arrows: drawn with right-click drag; a left click or touch hides all arrows.
- Logged-out phones: logo and Book Free Demo on top; Learn, Practice, Login in a bottom bar. Practice (`/practice-hub`) is a placeholder page.
- Demo form fields: player name, age group, chess platform and optional username, WhatsApp number.

## SEO
- `public/robots.txt`, `public/sitemap.xml` (/, /learn, /login). Site address is set in `src/components/PageMeta.tsx` (`SITE_URL`) and `public/index.html`.
- `PageMeta` sets title, description and canonical per page; every page not in its list gets `noindex`.

## After login (Dec 2026)
- Login lands on the home page. Top bar: Learn, Practice (free, `/practice-hub`), Puzzles (paid, `/practice`), Study; the avatar circle opens Dashboard and Opponent prep.
- `/practice` has two tabs: For My Rating, and From My Games (opens the fix-weakness set directly). `/puzzles` redirects to the second tab.
- One board everywhere: `components/chess/boardStyle.tsx` (choice saved in user preferences `boardTheme`, `pieceSet`; picked on the dashboard).
- Puzzle effects in `utils/puzzleFx.ts`: shake and vibrate on a wrong move, confetti and coins on a solve.
- After a rated puzzle is solved, every new position is analysed by Stockfish automatically.
- Caching: practice puzzle library 12 h in localStorage, leaderboard 5 min, profile per tab.
- Opponent prep imports only the last 6 months of games (`sinceMonths` in `ImportGameRequest`).
- Free practice puzzles: `scripts/import-lichess-puzzles.js` writes `src/practice/puzzles.json` (Lichess, CC0).
- Sidebar and mobile app header removed; the top navbar is the only navigation on every page (Dec 2026).
- Dashboard caches live chess-site ratings (15 min) and the Chess.com avatar; leaderboard is cached in localStorage for 5 min.
