/*
 * Turns learn-content.md into the Learn section's data:
 *   public/learn/<topic id>.json   (loaded when a topic is opened)
 *   src/pawnsposes-ai/data/levels.ts (names and counts for the menus)
 * Run: node scripts/learn-content/build.js
 */
const fs = require('fs');
const path = require('path');
const { Chess } = require('chess.js');

const ROOT = path.join(__dirname, '..', '..');
const lines = fs.readFileSync(path.join(__dirname, 'learn-content.md'), 'utf8').split(/\r?\n/);

const FEN_RE = /((?:[pnbrqkPNBRQK1-8]{1,8}\/){7}[pnbrqkPNBRQK1-8]{1,8} [wb] (?:-|[KQkq]{1,4}) (?:-|[a-h][36]) \d+ \d+)/;
const strip = (s) => s.replace(/\*\*/g, '').replace(/`/g, '').trim();
const bare = (s) => s.replace(/^\s*(?:-\s+)?/, '').replace(/^\*\*/, '').replace(/\*\*(?=:)/, '');
const MOVES_RE = /^(Solution(?: \/ moves(?: to show| \(SAN\))| \(SAN\))?|Moves to show(?: \(SAN\))?|Answer \(SAN\)|Key line|Answer)\s*(?:\*\*)?\s*:\s*(.*)$/i;
const HIDDEN_RE = /^(Verification|Engine check|Engine note)\b/i;

/** Play as many SAN moves from the start of `text` as are legal. */
function playLine(fen, text) {
  const out = [];
  let c;
  try { c = new Chess(fen); } catch { return out; }
  const tokens = text.split(/[(;]/)[0].replace(/\d+\s*(\.\.\.|…|\.)/g, ' ').split(/\s+/).filter(Boolean);
  for (const raw of tokens) {
    const san = raw.replace(/[!?.,]+$/g, '').replace(/[!?]/g, '').replace(/^0-0-0/, 'O-O-O').replace(/^0-0/, 'O-O');
    let m;
    try { m = c.move(san); } catch { break; }
    if (!m) break;
    out.push({ uci: m.from + m.to + (m.promotion || ''), san: m.san, fen: c.fen() });
  }
  return out;
}

/* ---------- split the file into topics and tabs ---------- */
const topics = [];
let topic = null, tab = null;
for (const line of lines) {
  const t = line.match(/^## Topic: (.+?)\s+\((.+?), site id (l\dm\d)\)/);
  if (t) { topic = { id: t[3], title: t[1].trim(), intro: [], lesson: [], examples: [], notes: [], practice: [], check: [] }; topics.push(topic); tab = 'intro'; continue; }
  if (/^# /.test(line)) { topic = null; continue; }
  if (!topic) continue;
  const h = line.match(/^### (\d)\. /);
  if (h) { tab = ['lesson', 'examples', 'notes', 'practice', 'check'][+h[1] - 1]; continue; }
  topic[tab].push(line);
}

/* ---------- split a tab into items ---------- */
const STARTS = {
  lesson: /^\*\*Part \d/,
  examples: /^(\*\*)?(Example \d|E\d+\.)/,
  practice: /^(\*\*)?((l\dm\d-|[A-Z]{2}-)?P\d+\b)/,
  check: /^(\*\*)?((Checkpoint position|Position) \d|Q\d+\b|C\d+\b|[ABCD]\d+[. ])/,
};
const GROUP_RE = /^(#{4} .+|\*\*(Checkpoint \d|Checkpoint [ABC]:|Sub-topic|Part \d examples|Subtopic|Part \d:|[A-D]\. |Ruy Lopez|Sicilian|Queen's Gambit)[^*]*\*\*\s*$|\*\*(Engine-assisted preparation|Surprise weapons|Theoretical trends|Anti-computer strategies|Handling pressure|Pre-game routines|Post-game discipline|Managing energy across an event)\*\*\s*$)/;

function items(tabName, src) {
  const out = [];
  let cur = null, group = '';
  for (const line of src) {
    if (STARTS[tabName].test(line)) { cur = { head: line, group, lines: [] }; out.push(cur); continue; }
    if (tabName !== 'lesson' && GROUP_RE.test(line.trim())) {
      group = strip(line.replace(/^#+ /, '')).replace(/^Checkpoint section: /, '');
      cur = null;
      continue;
    }
    if (/^---\s*$/.test(line) || /^Pass( mark)?:|^\*\*Pass mark/.test(line)) continue;
    if (cur) cur.lines.push(line);
  }
  return out;
}

// Notes meant for whoever builds the site, not for students.
const tidy = (arr) =>
  arr.join('\n').replace(/^(Notation: every board|Engine notes?\b).*$/gm, '').replace(/^(\s*(?:-\s+)?)Board:\s*/gm, '$1').replace(/\n{3,}/g, '\n\n').trim();

/** The title is the bold part of the first line; anything after it belongs to the body. */
function header(head) {
  const m = head.match(/^\*\*(.+?)\*\*\s*(.*)$/);
  if (m) return { title: strip(m[1]).replace(/\s*_\(concept:.*$/, ''), rest: m[2].replace(/_\(concept: (.*)\)_/, 'Concept: $1') };
  return { title: strip(head), rest: '' };
}

/* ---------- lesson and examples: text and boards, in order ---------- */
function reading(tabName, src) {
  return items(tabName, src).map((it) => {
    let { title, rest } = header(it.head);
    // Unbolded headers carry their description after the first full stop.
    if (!/^\*\*/.test(it.head)) {
      const m = title.match(/^(Example [\d.]+ \([^)]*\))\.?\s*(.*)$/);
      if (m) { title = m[1]; rest = m[2]; }
    }
    const blocks = [];
    let text = rest ? [rest, ''] : [];
    let board = null;
    const flush = () => { if (tidy(text)) blocks.push({ md: tidy(text) }); text = []; };
    for (const line of it.lines) {
      const b = bare(line);
      if (HIDDEN_RE.test(b)) continue;
      const f = line.match(FEN_RE);
      if (f) {
        const around = strip(line.replace(f[1], '').replace(/^\s*-?\s*(Board:)?\s*(FEN:)?/i, '')).replace(/^\((White|Black) to move\)$/i, '');
        if (around) text.push(around, '');
        flush();
        board = { board: { fen: f[1], side: f[1].split(' ')[1], moves: [] } };
        blocks.push(board);
        continue;
      }
      if (/^(Side to move)\b/i.test(b)) continue;
      const mv = b.match(MOVES_RE);
      if (mv && board && !board.board.moves.length) {
        const moves = playLine(board.board.fen, strip(mv[2]));
        if (moves.length) {
          board.board.moves = moves;
          const note = mv[2].match(/\((?!White|Black)(.{25,})\)\s*\.?$/);
          text.push('**Moves:** ' + strip(mv[2].split(/\s\((?=[A-Z])/)[0]) + (note ? ' (' + note[1] + ')' : ''), '');
          continue;
        }
      }
      text.push(/^(Text):\s*$/i.test(b) || /^- Text:\s*$/.test(line) ? '' : line.replace(/^- Remember:\s*$/, '**Remember**').replace(/^\*\*Text\*\*$/, '').replace(/^Remember:\s*$/, '**Remember**').replace(/^ {2}(?=- )/, '').replace(/^ {2}(?=\S)/, ''));
    }
    flush();
    return { title, group: it.group || undefined, blocks };
  });
}

/* ---------- practice and checkpoint: question first, answer hidden ---------- */
function question(it, tabName) {
  let { title, rest } = header(it.head);
  const q = { title, group: it.group || undefined, task: [], explain: [], options: [] };
  if (rest) q.task.push(rest, '');
  if (!/^\*\*/.test(it.head)) {
    const m = title.match(/^((?:Checkpoint position|Position) [\w-]+(?: \([^)]*\))?|P\d+ \([^)]*\)|[A-D]?\d+\.|Q\d+\.|P\d+)[:.]?\s*(.*)$/);
    if (m) { q.title = m[1].replace(/\.$/, ''); if (m[2]) q.task.push(m[2], ''); }
  }
  let answering = false, answerText = '', keyLine = '', solution = '', hint = '', correct = '';
  for (const line of it.lines) {
    const b = bare(line);
    if (HIDDEN_RE.test(b)) continue;
    const f = line.match(FEN_RE);
    if (f && !q.fen) {
      q.fen = f[1];
      const around = strip(line.replace(f[1], '').replace(/^\s*-?\s*(Board:)?\s*(FEN:)?/i, '')).replace(/^\((White|Black) to move\);?\s*/i, '');
      if (around) q.task.push(around, '');
      continue;
    }
    const opt = line.match(/^\s*(?:-\s+)?([A-Da-d])\)\s+(.*)$/);
    if (opt && !answering) {
      // "A) 16.Nd5  B) 16.Ne2  C) ..." on one line
      const parts = line.trim().replace(/^-\s+/, '').split(/\s{2,}(?=[B-D]\) )/);
      parts.forEach((p) => q.options.push(strip(p.replace(/^[A-Da-d]\)\s+/, ''))));
      continue;
    }
    const corr = b.match(/^(?:Correct|Answer):\s*(?:\*\*)?([A-Da-d])(?![\w)])\.?\s*(.*)$/);
    if (corr && q.options.length) {
      correct = corr[1].toUpperCase();
      answering = true;
      if (corr[2]) q.explain.push(corr[2].replace(/^Why:\s*/, ''), '');
      continue;
    }
    if (/^Hint:/i.test(b)) { hint = strip(b.replace(/^Hint:/i, '')); continue; }
    if (/^(Question|Task|Position from|Source|Side to move|Options)\b/i.test(b)) {
      if (!/^Side to move/i.test(b)) q.task.push(line.replace(/^\s*-\s+/, '').replace(/^(Question|Task):\s*/i, ''), '');
      continue;
    }
    const mv = b.match(MOVES_RE);
    if (mv) {
      answering = true;
      const value = strip(mv[2]);
      if (/^Solution/i.test(mv[1])) solution = value;
      else if (/^Key/i.test(mv[1])) keyLine = value;
      else { answerText = value; q.explain.push('**Answer:** ' + value, ''); }
      continue;
    }
    if (/^Unique:/i.test(b)) { answering = true; continue; }
    if (/^(Explanation|Why|What to notice)/i.test(b)) {
      answering = true;
      const v = b.replace(/^(Explanation|Why)\s*(\*\*)?:\s*/i, '');
      if (v) q.explain.push(v, '');
      continue;
    }
    (answering ? q.explain : q.task).push(line.replace(/^\s*-\s+(?=Answer)/, ''));
  }
  q.task = tidy(q.task);
  if (hint) q.hint = hint;

  if (q.options.length >= 2 && correct) {
    q.correct = 'ABCD'.indexOf(correct);
  } else {
    q.options = undefined;
    const trap = /^(no\b|none\b|neither\b|only the king)/i.test(answerText) || /^\S*\?\?/.test(solution || answerText);
    let moves = [];
    if (q.fen) {
      for (const c of [solution, /^\d/.test(answerText) ? answerText : '', trap ? '' : keyLine]) {
        if (!c) continue;
        moves = playLine(q.fen, c);
        if (moves.length) { if (/^\s*\d+\s*(\.+|…)?\s*\S*\?\?/.test(c)) moves = []; break; }
      }
    }
    if (moves.length) q.moves = moves;
    const line = solution || keyLine;
    if (line && !/^check: none/i.test(line)) q.explain.unshift('**Solution:** ' + line, '');
  }
  q.explain = tidy(q.explain);
  return q;
}

/* ---------- build ---------- */
const NAMES = ['Beginner', 'Intermediate', 'Advanced', 'FIDE & Competitive'];
const levelsSrc = fs.readFileSync(path.join(ROOT, 'src/pawnsposes-ai/data/levels.ts'), 'utf8');
const old = JSON.parse(levelsSrc.slice(levelsSrc.indexOf('= [') + 2).trim().replace(/;$/, ''));
const report = [];

for (const t of topics) {
  const data = {
    id: t.id,
    intro: tidy(t.intro),
    lesson: reading('lesson', t.lesson),
    examples: reading('examples', t.examples),
    notes: tidy(t.notes).replace(/\n---\s*$/, ''),
    practice: items('practice', t.practice).map((x) => question(x, 'practice')),
    check: items('check', t.check).map((x) => question(x, 'check')),
  };
  const passLine = t.check.join('\n').match(/Pass(?: mark)?:\*{0,2}\s*(\d+) of (\d+)/);
  const level = +t.id[1];
  data.pass = passLine ? +passLine[1] : Math.ceil(data.check.length * (level === 1 ? 0.8 : 0.75));
  fs.writeFileSync(path.join(ROOT, 'public/learn', t.id + '.json'), JSON.stringify(data));

  const meta = old[level - 1].mods.find((m) => m.id === t.id);
  meta.parts = data.lesson.length;
  meta.practice = data.practice.length;
  report.push([t.id, data.lesson.length, data.examples.length, data.practice.length, data.practice.filter((q) => q.moves).length, data.check.length, data.check.filter((q) => q.options).length, data.check.filter((q) => q.moves).length, data.pass].join('\t'));
}

const slim = old.map((l, i) => ({ n: l.n, name: NAMES[i], goal: l.goal, ai: l.ai, mods: l.mods.map((m) => ({ id: m.id, t: m.t, s: m.s, parts: m.parts, practice: m.practice })) }));
fs.writeFileSync(
  path.join(ROOT, 'src/pawnsposes-ai/data/levels.ts'),
  '// Generated by scripts/learn-content/build.js. Edit learn-content.md, not this file.\nimport type { Level } from \'../types\';\n\nexport const LEVELS: Level[] = ' + JSON.stringify(slim) + ';\n',
);
console.log('topic\tparts\tex\tprac\tpracMoves\tcheck\tmcq\tmoves\tpass');
console.log(report.join('\n'));
