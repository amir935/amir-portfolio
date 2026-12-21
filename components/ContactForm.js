'use client';

import { useState } from 'react';
import { profile } from '@/lib/content';

const empty = { name: '', email: '', company: '', message: '', website: '' };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | unavailable
  const [error, setError] = useState('');
  const [sentTo, setSentTo] = useState('');

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      // contact.php runs on Hostinger. In `npm run dev` there's no PHP, so the
      // reply isn't JSON and the form falls back to the "email me directly" link.
      const res = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const isJson = (res.headers.get('content-type') || '').includes('application/json');
      const data = isJson ? await res.json().catch(() => ({})) : { error: 'not_configured' };
      if (res.ok && data.ok) {
        setSentTo(form.email);
        setForm(empty);
        setStatus('sent');
      } else if (!data.error || data.error === 'not_configured' || data.error === 'send_failed') {
        setStatus('unavailable');
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
        setStatus('error');
      }
    } catch {
      setStatus('unavailable');
    }
  }

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${form.name || 'a recruiter'}`)}&body=${encodeURIComponent(form.message)}`;

  if (status === 'sent') {
    return (
      <div className="form-card form-done" role="status">
        <span className="form-done-icon">✓</span>
        <h3>Message sent</h3>
        <p>
          Thanks for reaching out. I&apos;ll reply to <b>{sentTo}</b>, usually within a day.
        </p>
        <button className="btn btn-ghost" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate={false}>
      <div className="form-row">
        <label className="field">
          <span>Your name</span>
          <input required maxLength={100} value={form.name} onChange={update('name')} autoComplete="name" placeholder="Jane Doe" />
        </label>
        <label className="field">
          <span>Work email</span>
          <input required type="email" maxLength={200} value={form.email} onChange={update('email')} autoComplete="email" placeholder="jane@company.com" />
        </label>
      </div>
      <label className="field">
        <span>
          Company <small>(optional)</small>
        </span>
        <input maxLength={150} value={form.company} onChange={update('company')} autoComplete="organization" placeholder="Company name" />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          value={form.message}
          onChange={update('message')}
          placeholder="Tell me about the role or project…"
        />
      </label>
      {/* Spam trap: hidden from people, filled in by bots */}
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={update('website')} name="website" />

      {status === 'error' && (
        <p className="form-msg err" role="alert">
          {error}
        </p>
      )}
      {status === 'unavailable' && (
        <p className="form-msg err" role="alert">
          The form couldn&apos;t send right now.{' '}
          <a href={mailto}>Email me directly instead</a>.
        </p>
      )}

      <button className="btn btn-accent" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
