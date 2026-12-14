import { Fragment } from 'react';
import type { ReactNode } from 'react';

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s);]+|\*[^*\s][^*]*\*)/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith('**')) return <b key={i}>{inline(part.slice(2, -2))}</b>;
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
    return (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer">
        {part.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]}
      </a>
    );
  });
}

type Node = { kind: 'h' | 'p' | 'ul' | 'ol'; lines: string[]; start?: number };

function parse(md: string): Node[] {
  const out: Node[] = [];
  let open: Node | null = null;
  const push = (n: Node) => {
    out.push(n);
    open = n;
  };
  for (const raw of md.split('\n')) {
    const line = raw.trim();
    if (!line || line === '---') {
      open = null;
      continue;
    }
    const head = line.match(/^#{1,6}\s+(.*)$/) || line.match(/^\*\*([^*]+)\*\*$/);
    const bullet = line.match(/^[-•]\s+(.*)$/);
    const num = line.match(/^(\d+)[.)]\s+(.*)$/);
    const last = open as Node | null;
    if (head) {
      push({ kind: 'h', lines: [head[1]] });
      open = null;
    } else if (bullet) {
      if (last?.kind === 'ul') last.lines.push(bullet[1]);
      else push({ kind: 'ul', lines: [bullet[1]] });
    } else if (num) {
      if (last?.kind === 'ol') last.lines.push(num[2]);
      else push({ kind: 'ol', lines: [num[2]], start: +num[1] });
    } else if (last?.kind === 'p') last.lines.push(line);
    else push({ kind: 'p', lines: [line] });
  }
  return out;
}

/** The small part of Markdown the lesson content uses. */
export function Rich({ md, className }: { md: string; className?: string }) {
  return (
    <div className={'pp-rich' + (className ? ' ' + className : '')}>
      {parse(md).map((n, i) => {
        if (n.kind === 'h') return <h3 key={i}>{inline(n.lines[0])}</h3>;
        if (n.kind === 'p')
          return (
            <p key={i}>
              {n.lines.map((l, j) => (
                <Fragment key={j}>
                  {j > 0 && <br />}
                  {inline(l)}
                </Fragment>
              ))}
            </p>
          );
        const items = n.lines.map((l, j) => <li key={j}>{inline(l)}</li>);
        return n.kind === 'ul' ? (
          <ul key={i}>{items}</ul>
        ) : (
          <ol key={i} start={n.start}>
            {items}
          </ol>
        );
      })}
    </div>
  );
}
