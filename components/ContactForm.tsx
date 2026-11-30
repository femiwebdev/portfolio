'use client';

import Script from 'next/script';
import { useRef, useState, type FormEvent } from 'react';

// Optional Cloudflare Turnstile bot check: shown only when a site key is set.
const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
declare global {
  interface Window {
    turnstile?: { reset: (el?: string | HTMLElement) => void };
  }
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

const LIMITS = { name: 100, email: 254, message: 5000 };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [note, setNote] = useState('');
  // time-to-submit check: bots post instantly, people don't
  const startedAt = useRef(Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!data.name?.trim() || !data.email?.trim() || (data.message ?? '').trim().length < 10) {
      setStatus('error');
      setNote('Add your name, email and a message of at least 10 characters.');
      return;
    }

    setStatus('sending');
    setNote('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, elapsed: Date.now() - startedAt.current }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) throw new Error(json?.error || 'Message not sent. Try again, or email me directly.');
      setStatus('sent');
      setNote('Message sent. I reply within one working day.');
      form.reset();
      window.turnstile?.reset();
      startedAt.current = Date.now();
    } catch (err) {
      window.turnstile?.reset();
      setStatus('error');
      setNote(err instanceof Error ? err.message : 'Message not sent. Try again, or email me directly.');
    }
  }

  return (
    <form className="cform" onSubmit={onSubmit} noValidate>
      <label className="cform-field">
        <span>Name</span>
        <input name="name" autoComplete="name" required maxLength={LIMITS.name} />
      </label>
      <label className="cform-field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required maxLength={LIMITS.email} />
      </label>
      <label className="cform-field">
        <span>What do you need?</span>
        <select name="kind" defaultValue="Website or web app">
          <option>Website or web app</option>
          <option>Brand identity</option>
          <option>Campaign or social graphics</option>
          <option>Print and collateral</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="cform-field">
        <span>Brief, deadline and budget</span>
        <textarea name="message" rows={4} required minLength={10} maxLength={LIMITS.message} />
      </label>
      {/* honeypot: hidden from people and screen readers, irresistible to bots */}
      <div className="cform-hp" aria-hidden="true">
        <label>
          Company website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {TURNSTILE_KEY ? (
        <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
          <div className="cf-turnstile" data-sitekey={TURNSTILE_KEY} data-theme="light" />
        </>
      ) : null}
      <span className="cform-status" role="status" aria-live="polite" data-status={status}>
        {status === 'sending' ? 'Sending…' : note}
      </span>
      <button type="submit" className="btn" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent' : 'Send message'}
      </button>
    </form>
  );
}
