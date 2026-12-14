import { Fragment, type ReactNode } from 'react';

/** One piece of formatted text: plain text, or a styled run that holds more pieces. */
export type RichNode =
  | string
  | { kind: 'strong' | 'em'; children: RichNode[] }
  | { kind: 'code'; text: string };

/**
 * Parses **bold**, *italic* and `code`, including one inside the other, as in
 * *I didn't **go*** (italic sentence with a bold word). A `*` with no partner stays as text.
 */
export function parseRich(text: string): RichNode[] {
  return parse(text, 0, null)[0];
}

function parse(s: string, start: number, stop: '*' | '**' | null): [RichNode[], number] {
  const out: RichNode[] = [];
  let buf = '';
  let i = start;
  const flush = () => {
    if (buf) out.push(buf);
    buf = '';
  };
  while (i < s.length) {
    const c = s[i];
    if (c === '`') {
      const end = s.indexOf('`', i + 1);
      if (end > i + 1) {
        flush();
        out.push({ kind: 'code', text: s.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    if (c === '*') {
      const double = s.startsWith('**', i);
      if (stop === '**' && double) {
        flush();
        return [out, i + 2];
      }
      // "***Do** you work?*" is an italic sentence that starts with a bold word: when the next
      // run of asterisks is a "**", open the italic first so the bold sits inside it.
      if (stop === null && s.startsWith('***', i) && s[i + 3] !== '*' && nextRun(s, i + 3) === 2) {
        const [kids, next] = parse(s, i + 1, '*');
        if (next > 0) {
          flush();
          out.push({ kind: 'em', children: kids });
          i = next;
          continue;
        }
      }
      // A "**" opens bold only if another "**" closes it later. Inside italic, otherwise its
      // first "*" closes the italic, as at the end of *I didn't **go***.
      if (double && s.indexOf('**', i + 2) > i + 2) {
        const [kids, next] = parse(s, i + 2, '**');
        if (next > 0) {
          flush();
          out.push({ kind: 'strong', children: kids });
          i = next;
          continue;
        }
      }
      if (stop === '*') {
        flush();
        return [out, i + 1];
      }
      if (i + 1 < s.length && s[i + 1] !== ' ' && s.indexOf('*', i + 2) > 0) {
        const [kids, next] = parse(s, i + 1, '*');
        if (next > 0) {
          flush();
          out.push({ kind: 'em', children: kids });
          i = next;
          continue;
        }
      }
    }
    buf += c;
    i++;
  }
  flush();
  // No closing marker: the caller keeps the opening one as plain text.
  return [out, stop ? -1 : i];
}

/** Length of the next run of asterisks at or after `from` (0 if none). */
function nextRun(s: string, from: number) {
  const at = s.indexOf('*', from);
  if (at < 0) return 0;
  let n = 0;
  while (s[at + n] === '*') n++;
  return n;
}

/** Plain text of parsed pieces. */
export function richText(nodes: RichNode[]): string {
  return nodes.map((n) => (typeof n === 'string' ? n : n.kind === 'code' ? n.text : richText(n.children))).join('');
}

function render(nodes: RichNode[]): ReactNode[] {
  return nodes.map((n, i) => {
    if (typeof n === 'string') return <Fragment key={i}>{n}</Fragment>;
    if (n.kind === 'code') return <code key={i}>{n.text}</code>;
    if (n.kind === 'strong') return <strong key={i}>{render(n.children)}</strong>;
    return <em key={i}>{render(n.children)}</em>;
  });
}

/** Tiny inline formatter: **bold**, *italic* and `code` (shown as highlighted English). */
export function rich(text: string): ReactNode {
  return render(parseRich(text));
}
