'use client';

import React from 'react';
import { BarChart3, MousePointerClick, Sparkles, TrendingUp } from 'lucide-react';
import { AnalyticsSummary } from '@/types';

interface AnalyticsDashboardProps {
  analytics: AnalyticsSummary;
}

export function AnalyticsDashboard({ analytics }: AnalyticsDashboardProps) {
  const maxGarmentCount = Math.max(
    1,
    ...analytics.garmentDistribution.map((g) => g.count)
  );

  return (
    <div className="space-y-8">
      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-dusty bg-blushSoft p-5">
          <div className="flex items-center justify-between text-wine/75">
            <span className="text-[10px] uppercase tracking-[0.22em]">
              AI Styling Sessions
            </span>
            <Sparkles className="h-4 w-4 text-burgundy" />
          </div>
          <p className="mt-3 font-serif text-4xl font-light text-wine">
            {analytics.totalSessions}
          </p>
          <p className="mt-1 text-xs text-wine/70">
            Completed outfit curations
          </p>
        </div>

        <div className="rounded-2xl border border-dusty bg-blushSoft p-5">
          <div className="flex items-center justify-between text-wine/75">
            <span className="text-[10px] uppercase tracking-[0.22em]">
              Affiliate Clicks
            </span>
            <MousePointerClick className="h-4 w-4 text-burgundy" />
          </div>
          <p className="mt-3 font-serif text-4xl font-light text-wine">
            {analytics.totalClicks}
          </p>
          <p className="mt-1 text-xs text-wine/70">
            Across {analytics.totalImpressions.toLocaleString()} impressions
          </p>
        </div>

        <div className="rounded-2xl border border-dusty bg-blushSoft p-5">
          <div className="flex items-center justify-between text-wine/75">
            <span className="text-[10px] uppercase tracking-[0.22em]">
              Portfolio CTR
            </span>
            <TrendingUp className="h-4 w-4 text-burgundy" />
          </div>
          <p className="mt-3 font-serif text-4xl font-light text-wine">
            {analytics.overallCtr}%
          </p>
          <p className="mt-1 text-xs text-wine/70">
            Clicks / AI &amp; archive impressions
          </p>
        </div>

        <div className="rounded-2xl border border-dusty bg-blushSoft p-5">
          <div className="flex items-center justify-between text-wine/75">
            <span className="text-[10px] uppercase tracking-[0.22em]">
              Active Catalog
            </span>
            <BarChart3 className="h-4 w-4 text-burgundy" />
          </div>
          <p className="mt-3 font-serif text-4xl font-light text-wine">
            {analytics.activeProductsCount}
          </p>
          <p className="mt-1 text-xs text-wine/70">
            Shoppable affiliate pieces
          </p>
        </div>
      </div>

      {/* Middle Split: Most Uploaded Garments + Top Performing Affiliate Products */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-dusty bg-blushSoft p-6 lg:col-span-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-burgundy">
            Wardrobe Insights
          </p>
          <h2 className="mt-1 font-serif text-2xl text-wine">
            Most Uploaded Garment Types
          </h2>

          <div className="mt-6 space-y-4">
            {analytics.garmentDistribution.length === 0 ? (
              <p className="text-sm text-wine/70">No uploads recorded yet.</p>
            ) : (
              analytics.garmentDistribution.map((row) => (
                <div key={row.category}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="uppercase tracking-[0.16em] text-wine">
                      {row.category}
                    </span>
                    <span className="text-wine/70">{row.count} pieces</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-dusty">
                    <div
                      style={{
                        width: `${Math.round(
                          (row.count / maxGarmentCount) * 100
                        )}%`,
                      }}
                      className="h-full rounded-full bg-burgundy"
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-dusty bg-blushSoft p-6 lg:col-span-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-burgundy">
            Monetization Leaderboard
          </p>
          <h2 className="mt-1 font-serif text-2xl text-wine">
            Affiliate Clicks &amp; CTR per Product
          </h2>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead>
                <tr className="border-b border-dusty text-[10px] uppercase tracking-[0.2em] text-rose">
                  <th className="pb-3 font-medium">Piece</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 text-right font-medium">Impr.</th>
                  <th className="pb-3 text-right font-medium">Clicks</th>
                  <th className="pb-3 text-right font-medium">CTR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dusty/80">
                {analytics.productPerformance.map((item) => (
                  <tr key={item.id} className="hover:bg-dusty/35">
                    <td className="py-3 pr-3">
                      <p className="font-medium text-wine">{item.title}</p>
                      <p className="text-[11px] text-wine/70">
                        {item.brand} · {item.priceDisplay}
                      </p>
                    </td>
                    <td className="py-3 pr-3 uppercase tracking-[0.14em] text-wine/75">
                      {item.category}
                    </td>
                    <td className="py-3 text-right text-wine/75">
                      {item.impressions}
                    </td>
                    <td className="py-3 text-right font-medium text-wine">
                      {item.clicks}
                    </td>
                    <td className="py-3 text-right">
                      <span className="inline-block rounded-full border border-dusty bg-blush px-2.5 py-0.5 text-[11px] font-medium text-burgundy">
                        {item.ctr}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
