import type { Block, Inline } from '@/content/types';

const isSafeHref = (href: string) => /^(https?:|mailto:|\/(?!\/)|#)/i.test(href);

function renderInline(parts: Inline[]) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return <span key={i}>{part}</span>;
    if ('em' in part) return <em key={i}>{part.em}</em>;
    if ('strong' in part) return <strong key={i}>{part.strong}</strong>;
    if ('code' in part) return <code key={i}>{part.code}</code>;
    if ('link' in part) {
      const { href, text } = part.link;
      if (!isSafeHref(href)) return <span key={i}>{text}</span>; // blocks javascript: URLs
      const external = /^https?:/i.test(href);
      return (
        <a key={i} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {text}
        </a>
      );
    }
    return null;
  });
}

export default function RichText({ body }: { body?: Block[] }) {
  if (!body?.length) return null;
  return (
    <>
      {body.map((block, i) => {
        if (block.kind === 'h2') return <h2 key={i}>{block.text}</h2>;
        if (block.kind === 'h3') return <h3 key={i}>{block.text}</h3>;
        if (block.kind === 'ul')
          return (
            <ul key={i}>
              {block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        if (block.kind === 'quote') return <blockquote key={i}>{renderInline(block.text)}</blockquote>;
        if (block.kind === 'code')
          return (
            <pre key={i}>
              <code>{block.code}</code>
            </pre>
          );
        return <p key={i}>{renderInline(block.text)}</p>;
      })}
    </>
  );
}
