'use client';

import React, { useState } from 'react';
import { ExternalLink, Pencil, Plus } from 'lucide-react';
import { AffiliateProduct } from '@/types';
import {
  HoldToConfirm,
  ProgressiveImage,
  SearchExpand,
  ToggleSquash,
} from '@/components/motion';

interface ProductCatalogManagerProps {
  products: AffiliateProduct[];
  onAdd: () => void;
  onEdit: (product: AffiliateProduct) => void;
  onRefresh: () => void;
}

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return 'affiliate link';
  }
}

export function ProductCatalogManager({
  products,
  onAdd,
  onEdit,
  onRefresh,
}: ProductCatalogManagerProps) {
  const [search, setSearch] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = products.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.affiliateUrl.toLowerCase().includes(q)
    );
  });

  const handleToggleActive = async (product: AffiliateProduct, next: boolean) => {
    setBusyId(product.id);
    try {
      await fetch(`/api/admin/products/${product.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: next }),
      });
      onRefresh();
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (product: AffiliateProduct) => {
    setBusyId(product.id);
    try {
      await fetch(`/api/admin/products/${product.id}`, { method: 'DELETE' });
      onRefresh();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchExpand
          value={search}
          onChange={setSearch}
          placeholder="Search products, brands, links..."
        />
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accentDark"
        >
          <Plus className="h-4 w-4" />
          <span>Add affiliate link</span>
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-line bg-surface p-8 text-center text-sm text-muted">
          {products.length === 0
            ? 'No affiliate links added yet. Any active link you add here will appear in the "Complete the Look" section.'
            : 'No affiliate products match your search.'}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((product) => {
            const ctr =
              product.impressions > 0
                ? ((product.clicks / product.impressions) * 100).toFixed(1)
                : '0.0';

            return (
              <div
                key={product.id}
                className={`flex flex-col gap-4 rounded-2xl border bg-surface p-4 transition-colors ${
                  product.active ? 'border-line' : 'border-line/70 opacity-75'
                }`}
              >
                <div className="flex gap-4">
                  <ProgressiveImage
                    src={product.imageUrl}
                    alt={product.title}
                    loading="lazy"
                    wrapperClassName="h-24 w-20 flex-shrink-0 rounded-xl border border-line bg-cream"
                    className="object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                          {product.brand} · {product.category}
                        </p>
                        <h3 className="truncate font-serif text-lg font-medium text-ink">
                          {product.title}
                        </h3>
                      </div>
                      <span
                        className={`flex-shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                          product.active
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-cream text-muted'
                        }`}
                      >
                        {product.active ? 'Active' : 'Paused'}
                      </span>
                    </div>

                    <p className="mt-0.5 text-sm font-medium text-accent">
                      {product.priceDisplay}
                    </p>
                    <p className="mt-1 truncate text-xs text-muted">
                      Link: {getDomain(product.affiliateUrl)}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
                      <span>{product.impressions} views</span>
                      <span className="font-medium text-ink">
                        {product.clicks} clicks
                      </span>
                      <span className="text-accent">{ctr}% CTR</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
                  <ToggleSquash
                    checked={product.active}
                    onChange={(next) => {
                      if (busyId !== product.id) {
                        void handleToggleActive(product, next);
                      }
                    }}
                    label={product.active ? 'Live' : 'Paused'}
                    ariaLabel={`Toggle ${product.title} active status`}
                  />

                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`/api/track-click/${product.id}?source=admin_test`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-line bg-cream px-3 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                    >
                      <span>Test Link</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onEdit(product)}
                      className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit</span>
                    </button>

                    <HoldToConfirm
                      label="Hold to Delete"
                      holdingLabel="Deleting..."
                      confirmedLabel="Removed"
                      variant="outline"
                      durationMs={700}
                      disabled={busyId === product.id}
                      onConfirm={() => void handleDelete(product)}
                      className="!px-3 !py-1.5 !text-xs text-red-700 hover:!border-red-400"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
