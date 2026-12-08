/**
 * Downloads practice puzzles from the public Lichess puzzle API (Lichess puzzles are CC0)
 * and writes them to src/practice/puzzles.json.
 *
 *   node scripts/import-lichess-puzzles.js [perTopic]
 *
 * Only the position, solution, rating and themes are kept: no player names.
 * One request at a time; on HTTP 429 it waits a minute, as Lichess asks.
 */
const fs = require('fs');
const path = require('path');

const PER_TOPIC = Number(process.argv[2]) || 20;
const OUT = path.join(__dirname, '..', 'src', 'practice', 'puzzles.json');
// Asking for different difficulties gives a spread of ratings inside each topic.
const DIFFICULTIES = ['easiest', 'easier', 'normal', 'harder', 'hardest'];

const TOPICS = [
  'mateIn1', 'mateIn2', 'backRankMate', 'smotheredMate',
  'fork', 'pin', 'skewer', 'discoveredAttack', 'doubleCheck', 'hangingPiece',
  'trappedPiece', 'deflection', 'attraction', 'sacrifice', 'quietMove', 'defensiveMove',
  'advancedPawn', 'pawnEndgame', 'rookEndgame', 'opening'
];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** fetch that waits and retries when the connection drops. */
async function safeFetch(url, init) {
  for (let i = 0; ; i++) {
    try {
      return await fetch(url, init);
    } catch (error) {
      if (i >= 10) throw error;
      console.log('network error, retrying in 30s');
      await wait(30000);
    }
  }
}

async function fetchPuzzle(topic, difficulty) {
  for (;;) {
    const res = await safeFetch(`https://lichess.org/api/puzzle/next?angle=${topic}&difficulty=${difficulty}`, {
      headers: { Accept: 'application/json', 'User-Agent': 'chess-practice-importer' }
    });
    if (res.status === 429) {
      console.log('rate limited, waiting 60s');
      await wait(60000);
      continue;
    }
    if (!res.ok) throw new Error(`${topic}: HTTP ${res.status}`);
    return res.json();
  }
}

(async () => {
  const existing = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : [];
  const byId = new Map(existing.map((p) => [p.id, p]));

  const keep = (topic, { puzzle, game }) => {
    if (byId.has(puzzle.id)) return;
    byId.set(puzzle.id, {
      id: puzzle.id,
      topic,
      rating: puzzle.rating,
      fen: puzzle.fen,
      lastMove: puzzle.lastMove,
      moves: puzzle.solution,
      themes: puzzle.themes,
      game: game.id
    });
  };

  for (const topic of TOPICS) {
    const have = () => [...byId.values()].filter((p) => p.topic === topic).length;
    // One request for the whole topic; fall back to single puzzles if the batch call is refused.
    for (let attempt = 0; attempt < 5 && have() < PER_TOPIC; attempt++) {
      const res = await safeFetch(`https://lichess.org/api/puzzle/batch/${topic}?nb=${PER_TOPIC}`, {
        headers: { Accept: 'application/json', 'User-Agent': 'chess-practice-importer' }
      });
      if (res.status === 429) {
        console.log('rate limited, waiting 60s');
        await wait(60000);
        continue;
      }
      if (!res.ok) break;
      const { puzzles = [] } = await res.json();
      puzzles.forEach((item) => keep(topic, item));
      await wait(1500);
    }
    let tries = 0;
    while (have() < PER_TOPIC && tries < PER_TOPIC * 3) {
      const difficulty = DIFFICULTIES[tries % DIFFICULTIES.length];
      tries++;
      const { puzzle, game } = await fetchPuzzle(topic, difficulty);
      if (!byId.has(puzzle.id)) {
        byId.set(puzzle.id, {
          id: puzzle.id,
          topic,
          rating: puzzle.rating,
          fen: puzzle.fen,
          lastMove: puzzle.lastMove,
          moves: puzzle.solution,
          themes: puzzle.themes,
          game: game.id
        });
      }
      await wait(1200);
    }
    console.log(topic, have());
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, JSON.stringify([...byId.values()]));
  }
  console.log('done', byId.size);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
