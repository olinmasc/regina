'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { AnalyticsSummary } from '@/types';

interface AnalyticsDashboardProps {
  analytics: AnalyticsSummary;
}

export function AnalyticsDashboard({ analytics }: AnalyticsDashboardProps) {
  const maxCount = Math.max(
    1,
    ...analytics.garmentDistribution.map((g) => g.count)
  );

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <p className="text-xs text-muted">Stylist sessions</p>
          <p className="mt-2 font-serif text-3xl text-ink">
            {analytics.totalSessions}
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <p className="text-xs text-muted">Affiliate clicks</p>
          <p className="mt-2 font-serif text-3xl text-accent">
            {analytics.totalClicks}
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <p className="text-xs text-muted">Click-through rate</p>
          <p className="mt-2 font-serif text-3xl text-ink">
            {analytics.overallCtr}%
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <p className="text-xs text-muted">Active affiliate links</p>
          <p className="mt-2 font-serif text-3xl text-ink">
            {analytics.activeProductsCount}
          </p>
        </div>
      </div>

      {/* Affiliate Product Clicks & CTR Table */}
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="border-b border-line px-6 py-4">
          <h2 className="font-serif text-2xl text-ink">
            Affiliate Clicks &amp; CTR by Product
          </h2>
          <p className="mt-0.5 text-xs text-muted">
            Clicks are tracked via <code>/api/track-click/[id]</code> from the
            homepage and AI Stylist results.
          </p>
        </div>

        {analytics.productPerformance.length === 0 ? (
          <p className="px-6 py-8 text-sm text-muted">
            No affiliate products added yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-line bg-cream/70 text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-6 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Brand</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 text-right font-medium">Views</th>
                  <th className="px-4 py-3 text-right font-medium">Clicks</th>
                  <th className="px-4 py-3 text-right font-medium">CTR</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {analytics.productPerformance.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-blush/20"
                  >
                    <td className="px-6 py-3.5 font-medium text-ink">
                      {row.title}
                    </td>
                    <td className="px-4 py-3.5 text-muted">{row.brand}</td>
                    <td className="px-4 py-3.5 text-muted">{row.category}</td>
                    <td className="px-4 py-3.5 text-ink">{row.priceDisplay}</td>
                    <td className="px-4 py-3.5 text-right text-muted">
                      {row.impressions}
                    </td>
                    <td className="px-4 py-3.5 text-right font-semibold text-accent">
                      {row.clicks}
                    </td>
                    <td className="px-4 py-3.5 text-right text-ink">
                      {row.ctr}%
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          row.active
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-cream text-muted'
                        }`}
                      >
                        {row.active ? 'Active' : 'Paused'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <a
                        href={`/api/track-click/${row.id}?source=admin_analytics`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accentDark"
                      >
                        <span>Open</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Uploaded garment breakdown */}
      <div className="rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-2xl text-ink">Most uploaded items</h2>
        <div className="mt-4 space-y-3">
          {analytics.garmentDistribution.length === 0 ? (
            <p className="text-sm text-muted">No sessions recorded yet.</p>
          ) : (
            analytics.garmentDistribution.map((row) => (
              <div key={row.category}>
                <div className="flex justify-between text-sm">
                  <span className="text-ink">{row.category}</span>
                  <span className="text-muted">{row.count}</span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-cream">
                  <div
                    style={{
                      width: `${Math.round((row.count / maxCount) * 100)}%`,
                    }}
                    className="h-full rounded-full bg-accent"
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
