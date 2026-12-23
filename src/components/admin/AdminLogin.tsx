'use client';

import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { ButtonToProgress } from '@/components/motion';
import type { ProgressButtonStatus } from '@/components/motion';

interface AdminLoginProps {
  onSuccess: () => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<ProgressButtonStatus>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('loading');
    setError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Incorrect password.');
        setStatus('error');
        window.setTimeout(() => setStatus('idle'), 1300);
      } else {
        setStatus('success');
        window.setTimeout(() => {
          onSuccess();
        }, 350);
      }
    } catch {
      setError('Could not connect. Please try again.');
      setStatus('error');
      window.setTimeout(() => setStatus('idle'), 1300);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto my-12 max-w-md rounded-2xl border border-line bg-surface p-8 shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white">
        <Lock className="h-5 w-5" />
      </div>
      <h1 className="mt-4 font-serif text-3xl text-ink">Admin Sign In</h1>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">
        Manage affiliate product links, track clicks &amp; CTR, and view
        consultation messages.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="admin-password"
            className="block text-sm font-medium text-ink"
          >
            Password
          </label>
          <input
            id="admin-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-cream px-3.5 py-2.5 text-base text-ink focus:border-accent focus:outline-none"
          />
        </div>

        {error && <p className="text-sm text-red-700">{error}</p>}

        <ButtonToProgress
          type="submit"
          status={status}
          disabled={loading}
          idleLabel="Sign in"
          loadingLabel="Checking"
          successLabel="Signed in"
          errorLabel="Try again"
          className="w-full"
        />
      </form>
    </div>
  );
}
