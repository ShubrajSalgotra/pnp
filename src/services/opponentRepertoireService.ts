import { gameImportService } from './gameImport';
import {
  buildOpponentOpeningBook,
  type ChessColor,
  type OpponentOpeningBook,
} from '../utils/opponentOpeningBook';

/** Games read between two screen updates. */
const BATCH = 20;

export async function fetchOpponentOpeningBook(
  platform: 'lichess' | 'chess.com',
  username: string,
  onProgress?: (gamesFetched: number, completedPages?: number, totalPages?: number) => void,
  opponentColor?: ChessColor,
  maxGames = 200,
  onStudy?: (gamesStudied: number, total: number) => void
): Promise<OpponentOpeningBook> {
  const { games } = await gameImportService.importGames({
    platform,
    username,
    count: maxGames,
    playedAs: opponentColor && (opponentColor === 'w' ? 'white' : 'black'),
    usefulOnly: true,
    // Recent games show how the opponent plays now, and keep the import quick.
    sinceMonths: 6,
    onProgress,
  });

  if (!games.length) {
    throw new Error(`No games were found for ${username}.`);
  }

  // Reading a game takes a few milliseconds, so go in small batches to keep the page responsive.
  const positions: OpponentOpeningBook['positions'] = new Map();
  let gamesUsed = 0;
  let movesIndexed = 0;

  for (let start = 0; start < games.length; start += BATCH) {
    const part = buildOpponentOpeningBook(games.slice(start, start + BATCH), username, { opponentColor });
    gamesUsed += part.gamesUsed;
    movesIndexed += part.movesIndexed;
    part.positions.forEach((moves, key) => {
      const known = positions.get(key);
      if (!known) {
        positions.set(key, moves);
        return;
      }
      moves.forEach((move) => {
        const same = known.find((item) => item.san === move.san);
        if (same) same.count += move.count;
        else known.push(move);
      });
    });
    onStudy?.(Math.min(start + BATCH, games.length), games.length);
    await new Promise((resolve) => setTimeout(resolve, 0));
  }

  positions.forEach((moves) => moves.sort((a, b) => b.count - a.count));

  return { positions, gamesUsed, movesIndexed, gamesScanned: games.length, source: 'full-archive' };
}
