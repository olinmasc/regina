'use client';

import React, { useState } from 'react';
import { Lock } from 'lucide-react';

interface AdminLoginProps {
  onSuccess: () => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Incorrect passphrase.');
      } else {
        onSuccess();
      }
    } catch {
      setError('Unable to reach authentication service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto my-16 max-w-md rounded-2xl border border-dusty bg-blushSoft p-8 md:p-10">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-burgundy text-blush">
        <Lock className="h-4 w-4" />
      </div>

      <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.26em] text-burgundy">
        Regina Pinto Atelier
      </p>
      <h1 className="mt-1 font-serif text-3xl font-light text-wine">
        Affiliate &amp; Catalog Portal
      </h1>
      <p className="mt-2 text-sm text-wine/75">
        Enter your atelier passphrase to manage shoppable affiliate links and
        view AI stylist conversion analytics.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-[10px] uppercase tracking-[0.22em] text-wine/75">
            Passphrase
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter passphrase"
            className="mt-1.5 w-full rounded-xl border border-dusty bg-blush px-3.5 py-3 text-sm text-wine placeholder:text-rose focus:border-burgundy focus:outline-none"
          />
        </div>

        {error && <p className="text-xs text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-burgundy py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-blush transition-colors hover:bg-wine disabled:opacity-50"
        >
          {loading ? 'Verifying...' : 'Enter Atelier Portal'}
        </button>

        {process.env.NODE_ENV === 'development' && (
          <p className="pt-1 text-center text-[11px] text-wine/70">
            Local testing passphrase: <code className="text-burgundy font-medium">regina2026</code>
          </p>
        )}
      </form>
    </div>
  );
}
