'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

// Plain share links (no third-party scripts), plus copy-link and, on phones, the
// system share sheet.
export default function ShareRow({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  // only known in the browser, so checked after mount to keep server and client HTML the same
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare('share' in navigator), []);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy this link:', url);
    }
  };

  const native = async () => {
    try {
      await navigator.share({ title, url });
    } catch {
      // dismissed
    }
  };

  return (
    <div className="article-share">
      <span>Share</span>
      <a href={`https://x.com/intent/post?text=${t}&url=${u}`} target="_blank" rel="noopener noreferrer">
        <Icon name="x" size={14} /> X
      </a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">
        <Icon name="linkedin" size={14} /> LinkedIn
      </a>
      <a href={`https://wa.me/?text=${t}%20${u}`} target="_blank" rel="noopener noreferrer">
        <Icon name="whatsapp" size={14} /> WhatsApp
      </a>
      <button type="button" onClick={copy}>
        {copied ? 'Link copied' : 'Copy link'}
      </button>
      {canShare ? (
        <button type="button" onClick={native}>
          More…
        </button>
      ) : null}
    </div>
  );
}
