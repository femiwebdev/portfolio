import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import type { Block, Inline, Post } from '@/content/types';

// Posts are Markdown files in content/posts. The file name is the URL slug.
//
//   ---
//   title: My post
//   date: 2026-12-08
//   tag: Engineering
//   intro: One or two sentences for the list page and link previews.
//   original: dev.to https://dev.to/...      (optional: where it first appeared)
//   ---
//
//   Paragraphs, ## headings, ### subheadings, - lists, > quotes, ``` code ```,
//   **bold**, *italic*, `code` and [links](https://...).
//
// Files whose name starts with _ are drafts and are not published.
const DIR = path.join(process.cwd(), 'content/posts');

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function frontmatter(src: string) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(src);
  const data: Record<string, string> = {};
  if (!m) return { data, body: src };
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i < 1) continue;
    data[line.slice(0, i).trim()] = line
      .slice(i + 1)
      .trim()
      .replace(/^(['"])(.*)\1$/, '$2');
  }
  return { data, body: src.slice(m[0].length) };
}

// **bold**, *italic* or _italic_, `code`, [text](href); anything else is plain text.
export function inline(text: string): Inline[] {
  const out: Inline[] = [];
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|_([^_]+)_|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push({ code: m[1] });
    else if (m[2] !== undefined) out.push({ strong: m[2] });
    else if (m[3] !== undefined || m[4] !== undefined) out.push({ em: (m[3] ?? m[4])! });
    else out.push({ link: { text: m[5], href: m[6] } });
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function blocks(md: string): Block[] {
  const out: Block[] = [];
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith('```')) {
      const code: string[] = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) code.push(lines[i]);
      out.push({ kind: 'code', code: code.join('\n') });
      i++;
      continue;
    }
    if (line.startsWith('### ')) {
      out.push({ kind: 'h3', text: line.slice(4).trim() });
      i++;
      continue;
    }
    if (line.startsWith('## ') || line.startsWith('# ')) {
      out.push({ kind: 'h2', text: line.replace(/^#+\s/, '').trim() });
      i++;
      continue;
    }
    if (/^[-*] /.test(line)) {
      const items: Inline[][] = [];
      for (; i < lines.length && /^[-*] /.test(lines[i]); i++) items.push(inline(lines[i].slice(2).trim()));
      out.push({ kind: 'ul', items });
      continue;
    }
    if (line.startsWith('>')) {
      const q: string[] = [];
      for (; i < lines.length && lines[i].startsWith('>'); i++) q.push(lines[i].replace(/^>\s?/, ''));
      out.push({ kind: 'quote', text: inline(q.join(' ').trim()) });
      continue;
    }
    // a paragraph runs until a blank line or the start of another block
    const para: string[] = [];
    for (; i < lines.length && lines[i].trim() && !/^(```|#{1,3} |[-*] |>)/.test(lines[i]); i++)
      para.push(lines[i].trim());
    const text = para.join(' ');
    // a paragraph that is only **bold text** is a heading (how dev.to exports often look)
    const bold = /^\*\*([^*]+)\*\*$/.exec(text);
    out.push(bold ? { kind: 'h2', text: bold[1] } : { kind: 'p', text: inline(text) });
  }
  return out;
}

function readTime(md: string) {
  const words = md.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min`;
}

function load(file: string): Post {
  const slug = file.replace(/\.md$/, '');
  const { data, body } = frontmatter(readFileSync(path.join(DIR, file), 'utf8'));
  if (!data.title || !/^\d{4}-\d{2}-\d{2}$/.test(data.date ?? '')) {
    throw new Error(`content/posts/${file} needs a title and a date like 2026-12-08`);
  }
  const [y, m, d] = data.date.split('-').map(Number);
  const original = data.original?.match(/^(.+?)\s+(https?:\/\/\S+)$/);
  return {
    slug,
    title: data.title,
    publishedAt: data.date,
    date: `${String(d).padStart(2, '0')} ${MONTHS[m - 1]} ${y}`,
    read: readTime(body),
    tag: data.tag || 'Notes',
    intro: data.intro || undefined,
    body: blocks(body),
    original: original ? { name: original[1], url: original[2] } : undefined,
  };
}

// Read the folder on every call: a build reads it once per page anyway, and in
// `next dev` a post you just saved shows up without restarting the server.
export const getPosts = (): Post[] =>
  readdirSync(DIR)
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map(load)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);
