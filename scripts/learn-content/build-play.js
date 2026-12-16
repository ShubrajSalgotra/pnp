/*
 * Turns the parsed topics of levels 2 to 4 (public/learn/<id>.json, made by build.js) into
 * the "play" version of each topic: the ideas, rounds of puzzles and a checkpoint,
 * public/learn/<id>.play.json
 *
 * Run after build.js:  node scripts/learn-content/build.js && node scripts/learn-content/build-play.js
 * Then make the voice for the lines that are spoken:  python scripts/learn-audio/generate.py <voice.onnx>
 */
const fs = require('fs');
const path = require('path');
const { Chess } = require('chess.js');

const DIR = path.join(__dirname, '..', '..', 'public', 'learn');
const LEVEL_NAMES = { 2: 'Rocky', 3: 'Bishop Bea', 4: 'Kingsley' };

const clean = (s) => String(s || '').replace(/\*\*/g, '').replace(/`/g, '').replace(/[ \t]+\n/g, '\n').trim();
/** Cuts at the end of a sentence, so a long explanation still fits in the speech bubble. */
function shorten(text, max) {
  const t = clean(text).replace(/\n{2,}/g, '\n');
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  return (stop > max * 0.5 ? cut.slice(0, stop + 1) : cut.replace(/\s+\S*$/, '') + '…').trim();
}

/** Cuts a point at a sentence or clause, so it never ends in the middle of a thought. */
function point(text, max) {
  const t = clean(text).replace(/\s+/g, ' ');
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '), cut.lastIndexOf(': '), cut.lastIndexOf(', '), cut.lastIndexOf(' - '));
  if (stop < max * 0.45) return cut.replace(/\s+\S*$/, '') + '…';
  return cut.slice(0, stop).replace(/[,;:\-\s]+$/, '') + '.';
}

const NUMBERS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const PIECES = { K: 'king', Q: 'queen', R: 'rook', B: 'bishop', N: 'knight' };
/** Chess notation, said the way a coach says it, so the voice does not spell letters. */
function speakable(text) {
  return clean(text)
    .replace(/\b\d+\s*\.(\.\.)?\s*(?=[KQRBNOa-h])/g, '')
    .replace(/O-O-O/g, 'castles long')
    .replace(/O-O/g, 'castles short')
    .replace(/\b([KQRBN])?([a-h])?(x)?([a-h])([1-8])(?:=([QRBN]))?([+#])?(?![A-Za-z0-9])/g,
      (m, piece, file, take, to, rank, promo, mark) =>
        [piece && PIECES[piece], file && !piece && take ? file + ' pawn' : file && !take ? file : '', take && 'takes', `${to} ${NUMBERS[rank]}`,
          promo && 'promotes to ' + PIECES[promo], mark === '+' ? 'check' : mark === '#' ? 'mate' : ''].filter(Boolean).join(' '))
    .replace(/[••]/g, '.')
    .replace(/\s*\n+\s*/g, '. ')
    .replace(/[“”"]/g, '')
    .replace(/\s+\./g, '.')
    .replace(/\.\s*\./g, '.')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** An explanation without pointers to things the student cannot see: examples, option letters. */
function standalone(text) {
  const t = clean(text).replace(/\s*\([^)]*\bExample \d[^)]*\)/g, '');
  const kept = t.split(/(?<=[.!?])\s+/).filter((x) => !/\bExample \d|\bExamples \d|\b(?:option|answer)s? [A-D]\b|\b[A-D]\)|\b[A-D] (?:is|are) (?:a|the|only|wrong|right|correct|too)\b|\bD is\b/.test(x));
  return kept.length ? kept.join(' ') : t;
}

const AUTHORED = { ...require('./stations'), ...require('./stations-l3'), ...require('./stations-l4') };
/** The right option is written first; this turns the list so it is not always on top, the same way on every build. */
function mixed(key, options, answer) {
  const turn = [...key].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 9973, 7) % options.length;
  return { options: options.map((_, i) => options[(i + turn) % options.length]), answer: (answer - turn + options.length) % options.length };
}
const move = (m) => ({ from: m.uci.slice(0, 2), to: m.uci.slice(2, 4), fen: m.fen });
const side = (fen) => (fen.split(' ')[1] === 'w' ? 'White' : 'Black');
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

function build(id, level, mod) {
  const t = JSON.parse(fs.readFileSync(path.join(DIR, `${id}.json`), 'utf8'));
  const texts = {};
  const speech = {};
  const spoken = ['adYes', 'adGreat', 'adRight', 'adNo', 'adStart', 'adPass', 'adFail', 'adWrong'];
  const add = (key, text, voiced) => {
    texts[key] = text;
    if (voiced) { spoken.push(key); speech[key] = speakable(text); }
  };

  /* ---- the ideas: one step for each part of the lesson ---- */
  let lastFen = START;
  const learn = t.lesson.map((part, i) => {
    const mds = part.blocks.filter((b) => b.md).map((b) => b.md);
    const board = part.blocks.find((b) => b.board);
    const all = mds.join('\n');
    const remember = all.match(/\*{0,2}Remember:?\*{0,2}\s*\n((?:\s*-\s+.*\n?)+)/);
    let text;
    if (remember) text = remember[1].split('\n').map((l) => l.replace(/^\s*-\s+/, '').trim()).filter(Boolean).slice(0, 3).map((l) => '• ' + shorten(l, 125)).join('\n');
    else text = shorten(mds.find((md) => md.length > 80) || mds[0] || part.title, 300);
    const key = `${id}-i${i + 1}`;
    // The part's title leads, so the student knows what the picture is about.
    const title = clean(part.title).replace(/^Part \d+:\s*/, '');
    // A part with a hand-made station does not use the automatic idea, so it is not voiced.
    add(key, `${title}\n${text}`, !(AUTHORED[id] || {})[i]);
    texts[key] = `${title}\n${text}`;
    speech[key] = speakable(`${title}. ${text}`);
    const fen = board ? board.board.fen : lastFen;
    lastFen = fen;
    return { kind: 'replay', say: key, fen, moves: board ? board.board.moves.slice(0, 8).map(move) : [] };
  });

  /* ---- one station for each part of the lesson: the idea first, then its puzzles ---- */
  const stations = [];
  const solveScene = (item, key, exam) => {
    const theme = (item.title.match(/\(([^)]*)\)/) || [])[1] || '';
    const idea = theme.split(',').slice(1).join(',').trim();
    const task = clean(item.task).replace(/^\([^)]*\)\s*/, '');
    const intro = `${side(item.fen)} to move.${idea && !exam ? ` Idea: ${idea}.` : ''} ${task}`.replace(/\s+/g, ' ').trim();
    add(`${key}`, shorten(intro, 260), !exam);
    add(`${key}-why`, shorten(standalone(item.explain), 420));
    const first = move(item.moves[0]);
    return { kind: 'solve', say: key, [exam ? 'why' : 'after']: `${key}-why`, fen: item.fen, ...(exam ? {} : { line: item.moves.slice(1, 7).map(move) }), goal: { from: first.from, to: first.to }, wrong: exam ? 'examNo' : 'adWrong' };
  };
  // The puzzles are shared out between the parts in order, so every station has a few of its own.
  const usablePractice = t.practice.filter((p) => p.fen && p.moves && p.moves.length);
  const parts = learn.length;
  let given = 0;
  learn.forEach((scene, i) => {
    const upto = Math.round(((i + 1) * usablePractice.length) / parts);
    const items = usablePractice.slice(given, upto);
    const title = clean(t.lesson[i].title).replace(/^Part \d+:\s*/, '');
    const made = (AUTHORED[id] || {})[i];
    if (made) {
      const keyOf = (n) => `${id}-a${i + 1}-${n}`;
      const lessonBoard = (t.lesson[i].blocks.find((b) => b.board) || {}).board;
      const pz = (n) => (n === 'lesson' ? { fen: lessonBoard.fen, moves: lessonBoard.moves } : usablePractice[n - 1]);
      const steps = made.map((st, n) => {
        const key = keyOf(n + 1);
        add(key, st.say, true);
        if (st.why) add(`${key}-why`, st.why, true);
        if (st.after) add(`${key}-after`, st.after, true);
        if (st.see) {
          const q = pz(st.see);
          return { kind: 'replay', say: key, fen: q.fen, moves: q.moves.slice(0, st.upto || 8).map(move) };
        }
        if (st.ask) {
          const q = pz(st.ask);
          return { kind: 'choose', say: key, fen: q.fen, ...mixed(key, st.options, st.answer), wrong: 'adWrong', after: `${key}-why`, why: `${key}-why`, ...(st.show ? { show: st.show } : {}) };
        }
        if (st.quiz) return { kind: 'choose', say: key, fen: '', ...mixed(key, st.options, st.answer), wrong: 'adWrong', after: `${key}-why`, why: `${key}-why` };
        const q = pz(st.solve);
        const first = move(q.moves[0]);
        const firstSolve = made.findIndex((x) => x.solve) === n;
        return { kind: 'solve', say: key, fen: q.fen, goal: st.goal || { from: first.from, to: first.to }, wrong: 'adWrong', line: st.line === false ? [] : q.moves.slice(1, 7).map(move), ...(st.hint ?? firstSolve ? { hint: true } : {}), show: st.show || [first.from], ...(st.after ? { after: `${key}-after` } : {}) };
      });
      stations.push({ id: `s${i + 1}`, title: shorten(title, 34), scenes: [...steps, { kind: 'done', say: 'adGreat', position: {} }] });
      given = upto;
      return;
    }
    stations.push({
      id: `s${i + 1}`,
      title: shorten(title, 34),
      scenes: [scene, ...items.map((p, k) => ({ ...solveScene(p, `${id}-p${given + k + 1}`, false), ...(k === 0 ? { hint: true } : {}) })), { kind: 'done', say: 'adGreat', position: {} }]
    });
    given = upto;
  });

  /* ---- the checkpoint: eight questions picked evenly ---- */
  const usable = t.check.filter((c) => !/Example|diagram|above|Part \d|Position \d|checkpoint/i.test(c.task) && (c.options ? c.options.length >= 2 : c.fen && c.moves && c.moves.length));
  const mcq = usable.filter((c) => c.options);
  const pos = usable.filter((c) => !c.options);
  const evenly = (list, n) => (list.length <= n ? list : Array.from({ length: n }, (_, k) => list[Math.floor((k * list.length) / n)]));
  const picked = [...evenly(pos, Math.min(3, pos.length)), ...evenly(mcq, 8 - Math.min(3, pos.length))];
  // Questions and puzzles alternate, so the checkpoint does not feel like two tests.
  const exam = [];
  const qs = picked.filter((c) => c.options);
  const ps = picked.filter((c) => !c.options);
  while (qs.length || ps.length) {
    if (qs.length) exam.push(qs.shift());
    if (qs.length) exam.push(qs.shift());
    if (ps.length) exam.push(ps.shift());
  }
  const examScenes = exam.map((c, k) => {
    const key = `${id}-c${k + 1}`;
    if (c.options) {
      add(key, shorten(c.task, 300));
      add(`${key}-why`, shorten(standalone(c.explain), 420));
      return { kind: 'choose', say: key, why: `${key}-why`, fen: '', options: c.options.map(clean), answer: c.correct, wrong: 'examNo' };
    }
    return solveScene(c, key, true);
  });

  /* ---- notes: one card for each section of the topic's notes, with the matching board ---- */
  const SKIP = /^(?:[A-Z]\.|\d+(?:\.\d+)*\.?)?\s*(?:key sources|real-game sources|sources|links to|how strong coaches|coach tips|tips for coaches|how to train)/i;
  const sections = [];
  for (const raw of String(t.notes).split('\n')) {
    const head = raw.match(/^\*\*(.+?)\*\*\s*$/) || raw.match(/^#{2,4}\s+(.+)$/);
    if (head) { sections.push({ title: clean(head[1]), lines: [] }); continue; }
    if (sections.length) sections[sections.length - 1].lines.push(raw);
  }
  const words = (x) => new Set(x.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w.length > 3));
  const notes = [];
  for (const sec of sections) {
    if (notes.length >= 8) break;
    if (SKIP.test(sec.title)) continue;
    const items = sec.lines
      .map((l) => l.replace(/^\s*(?:[-*]|\d+\.)\s+/, '').trim())
      .filter((l) => l && !/^(sources?|see also)\b/i.test(l) && !/https?:/.test(l) && !/:\s*$/.test(clean(l)) && clean(l).length > 25)
      .slice(0, 3)
      .map((l) => point(l.replace(/^\*?([A-Z][A-Za-z' ]{2,28})\.\*?\s/, '$1: '), 150));
    if (!items.length) continue;
    const title = sec.title.replace(/^([A-Z]\.|Part \d+:|Subtopic \d+:|\d+(?:\.\d+)*\.?)\s*/, '');
    // The board comes from the lesson part with the same number, or the same words.
    const num = (sec.title.match(/Part (\d)/) || [])[1];
    let part = num ? t.lesson[Number(num) - 1] : null;
    if (!part) {
      const mine = words(title);
      let best = 0;
      for (const p of t.lesson) {
        const hit = [...words(p.title)].filter((w) => mine.has(w)).length;
        if (hit > best) { best = hit; part = p; }
      }
    }
    // A card with no matching part still gets a board: the parts are used in turn.
    if (!part || !part.blocks.some((b) => b.board)) part = t.lesson.filter((p) => p.blocks.some((b) => b.board))[notes.length % Math.max(1, t.lesson.filter((p) => p.blocks.some((b) => b.board)).length)];
    const board = part && part.blocks.find((b) => b.board);
    const key = `${id}-n${notes.length + 1}`;
    texts[key] = items.join('\n');
    const first = board && board.board.moves[0];
    notes.push({ title: point(title, 60), theme: ['learn', 'r1', 'r2', 'r3'][notes.length % 4], say: key, position: {}, ...(board ? { fen: board.board.fen } : {}), ...(first ? { from: first.uci.slice(0, 2), to: [first.uci.slice(2, 4)] } : {}) });
  }

  Object.assign(texts, {
    adYes: 'Good. Keep going.',
    adGreat: 'Correct. Here is the idea.',
    adRight: 'Correct.',
    adNo: 'Not quite. Here is the idea.',
    adWrong: 'That is not the best move. Look again.',
    adStart: `${examScenes.length} questions. Take your time. Six correct answers pass the topic.`,
    adPass: 'Well done. You have passed this topic.',
    adFail: 'Not yet. Go through the ideas again, and try once more.'
  });
  for (const k of ['adYes', 'adGreat', 'adRight', 'adNo', 'adStart', 'adPass', 'adFail', 'adWrong']) speech[k] = speakable(texts[k]);

  return {
    level,
    stations,
    notes,
    exam: examScenes,
    pass: Math.max(1, examScenes.length - 2),
    notesFirst: notes.length ? notes[0].say : '',
    hero: { title: mod.t, text: `${LEVEL_NAMES[level]} is your guide. Finish a round without skipping to win its star.` },
    texts,
    speech,
    spoken: Array.from(new Set(spoken))
  };
}

// The topics and their sizes come from the site's own list.
const levelsTs = fs.readFileSync(path.join(__dirname, '..', '..', 'src', 'pawnsposes-ai', 'data', 'levels.ts'), 'utf8');
const levels = JSON.parse(levelsTs.match(/LEVELS: Level\[\] = (\[.*\]);/s)[1]);
let count = 0;
for (const lv of levels.filter((l) => l.n >= 2)) {
  for (const mod of lv.mods) {
    const out = build(mod.id, lv.n, mod);
    // The stations are counted before the topic is loaded, so the two must agree.
    const expect = mod.parts;
    if (out.stations.length !== expect) console.warn(mod.id, 'stations', out.stations.length, 'expected', expect);
    // Every solution must be a legal first move.
    for (const s of [...out.stations.flatMap((x) => x.scenes), ...out.exam]) {
      if (s.kind === 'solve') {
        const g = new Chess(s.fen);
        const fits = (m) => (s.goal === 'mate' ? (() => { const t = new Chess(s.fen); t.move(m); return t.isCheckmate(); })() : (!s.goal.from || m.from === s.goal.from) && [].concat(s.goal.to).includes(m.to));
        if (!g.moves({ verbose: true }).some(fits)) console.warn(mod.id, s.say, 'illegal first move');
      }
    }
    fs.writeFileSync(path.join(DIR, `${mod.id}.play.json`), JSON.stringify(out));
    console.log(mod.id, 'stations', out.stations.length, 'exam', out.exam.length, 'spoken', out.spoken.length, 'KB', Math.round(JSON.stringify(out).length / 1024));
    count++;
  }
}
console.log(count, 'topics written');
