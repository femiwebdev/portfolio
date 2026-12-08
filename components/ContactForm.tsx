'use client';

import Script from 'next/script';
import { useEffect, useRef, useState, type FormEvent } from 'react';

const TURNSTILE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Turnstile = {
  render: (
    el: HTMLElement,
    opts: {
      sitekey: string;
      theme?: 'light' | 'dark' | 'auto';
      callback?: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    },
  ) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

type Status = 'idle' | 'sending' | 'sent' | 'error';

const LIMITS = { name: 100, email: 254, message: 5000 };
const SEND_FAILED = 'Message not sent. Try again, or message me on WhatsApp.';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [note, setNote] = useState('');
  // bots submit instantly; people take a few seconds
  const startedAt = useRef(Date.now());

  // The human check is rendered explicitly every time the form mounts. Implicit
  // rendering only runs when Cloudflare's script first loads, so after navigating
  // away and back the widget was missing and every message was refused.
  const widgetBox = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [token, setToken] = useState('');

  const renderWidget = () => {
    if (!TURNSTILE_KEY || !widgetBox.current || !window.turnstile || widgetId.current) return;
    widgetId.current = window.turnstile.render(widgetBox.current, {
      sitekey: TURNSTILE_KEY,
      theme: 'light',
      callback: (t) => setToken(t),
      'expired-callback': () => setToken(''),
      'error-callback': () => setToken(''),
    });
  };

  const resetWidget = () => {
    setToken('');
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
  };

  useEffect(() => {
    renderWidget(); // the script may already be loaded from an earlier visit
    return () => {
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, []);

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
    if (TURNSTILE_KEY && !token) {
      setStatus('error');
      setNote('Please complete the “Verify you are human” check, then send again.');
      return;
    }

    setStatus('sending');
    setNote('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, 'cf-turnstile-response': token, elapsed: Date.now() - startedAt.current }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) throw new Error(json?.error || SEND_FAILED);
      setStatus('sent');
      setNote('Message sent. I reply within one working day.');
      form.reset();
      resetWidget();
      startedAt.current = Date.now();
    } catch (err) {
      resetWidget();
      setStatus('error');
      setNote(err instanceof Error ? err.message : SEND_FAILED);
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
      {/* Honeypot for bots. Its name and label are deliberately meaningless: a field
          called "website" was being filled by browser autofill, and the server then
          dropped real messages as spam. */}
      <div className="cform-hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="hp_field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {TURNSTILE_KEY ? (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            strategy="afterInteractive"
            onReady={renderWidget}
          />
          <div ref={widgetBox} className="cform-check" />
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
