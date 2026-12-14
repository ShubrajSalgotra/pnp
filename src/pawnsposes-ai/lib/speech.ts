/** Turns page text into words to speak, keeping track of where each one sits on screen. */

const PIECES: Record<string, string> = { K: 'king', Q: 'queen', R: 'rook', B: 'bishop', N: 'knight' };
const SAN = /^[("']*(\d+\.(?:\.\.)?|\d+…|\.\.\.|…)?(O-O-O|O-O|[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|(?:[a-h]x)?[a-h][1-8](?:=[QRBN])?)([+#]?)[!?]*([).,;:"']*)$/;

/** Chess notation read the way a coach would say it. */
export function sayToken(token: string): string {
  const m = token.match(SAN);
  if (!m) {
    if (/^https?:/.test(token)) return 'link';
    return token.replace(/[*_`|]/g, '').replace(/^[·•✓-]+$/, ',');
  }
  const [, no, move, mark, end] = m;
  let say: string;
  if (move === 'O-O') say = 'castles kingside';
  else if (move === 'O-O-O') say = 'castles queenside';
  else
    say = move
      .replace(/=([QRBN])/, (_, p) => ` promotes to ${PIECES[p]}`)
      .replace(/^[KQRBN]/, (p) => `${PIECES[p]} `)
      .replace('x', ' takes ');
  if (mark) say += mark === '#' ? ' checkmate' : ' check';
  const number = no && /\d/.test(no) ? `${parseInt(no, 10)}, ` : '';
  return `${number}${say}${end.replace(/[)("']/g, '')}`;
}

export interface Token {
  say: string;
  start: number;
  end: number;
}

/** Words of one element, grouped into sentences so long blocks don't get cut off by the browser. */
export function sentences(text: string): Token[][] {
  const out: Token[][] = [];
  let cur: Token[] = [];
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  let length = 0;
  while ((m = re.exec(text))) {
    const word = m[0];
    cur.push({ say: sayToken(word), start: m.index, end: m.index + word.length });
    length += word.length;
    const stop = /[.?!:;]["')]*$/.test(word) && !/^\d+\.(\.\.)?$/.test(word);
    if ((stop && length > 30) || length > 180) {
      out.push(cur);
      cur = [];
      length = 0;
    }
  }
  if (cur.length) out.push(cur);
  return out;
}

/** A DOM range over characters [start, end) of an element's text. */
export function rangeOf(el: Element, start: number, end: number): Range | null {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let at = 0;
  let began = false;
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const len = (node.nodeValue || '').length;
    if (!began && start < at + len) {
      range.setStart(node, start - at);
      began = true;
    }
    if (began && end <= at + len) {
      range.setEnd(node, end - at);
      return range;
    }
    at += len;
  }
  return null;
}
