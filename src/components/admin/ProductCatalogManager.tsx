'use client';

import React, { useMemo, useState } from 'react';
import {
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { AffiliateProduct } from '@/types';

interface ProductCatalogManagerProps {
  products: AffiliateProduct[];
  onAdd: () => void;
  onEdit: (product: AffiliateProduct) => void;
  onRefresh: () => void;
}

export function ProductCatalogManager({
  products,
  onAdd,
  onEdit,
  onRefresh,
}: ProductCatalogManagerProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat =
        categoryFilter === 'All' || p.category === categoryFilter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [products, search, categoryFilter]);

  const handleToggleActive = async (product: AffiliateProduct) => {
    await fetch(`/api/admin/products/${product.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ active: !product.active }),
    });
    onRefresh();
  };

  const handleDelete = async (product: AffiliateProduct) => {
    await fetch(`/api/admin/products/${product.id}`, { method: 'DELETE' });
    onRefresh();
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-dusty bg-blushSoft p-4 sm:flex-row sm:items-center">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-rose" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search piece or brand..."
              className="w-full rounded-full border border-dusty bg-blush py-2 pl-9 pr-4 text-xs text-wine placeholder:text-rose focus:border-burgundy focus:outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-full border border-dusty bg-blush px-4 py-2 text-xs uppercase tracking-[0.12em] text-wine focus:border-burgundy focus:outline-none"
          >
            {[
              'All',
              'Top',
              'Bottom',
              'Outerwear',
              'Dress',
              'Footwear',
              'Bag',
              'Jewelry',
            ].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-blush transition-colors hover:bg-wine"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Affiliate Piece</span>
        </button>
      </div>

      {/* Product Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((product) => (
          <div
            key={product.id}
            className={`flex gap-4 rounded-2xl border p-4 transition-colors ${
              product.active
                ? 'border-dusty bg-blush'
                : 'border-dusty/60 bg-blushSoft opacity-75'
            }`}
          >
            <img
              src={product.imageUrl}
              alt={product.title}
              className="h-24 w-20 flex-shrink-0 rounded-xl border border-dusty bg-blushSoft object-cover"
            />
            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-rose">
                      {product.brand} · {product.category}
                    </p>
                    <h3 className="mt-0.5 font-serif text-lg text-wine">
                      {product.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-burgundy">
                    {product.priceDisplay}
                  </span>
                </div>

                <p className="mt-1 line-clamp-2 text-xs text-wine/75">
                  {product.stylingNote}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-dusty pt-2.5 text-[11px]">
                <div className="flex items-center gap-3 text-wine/75">
                  <span>{product.clicks} clicks</span>
                  <span>·</span>
                  <span>{product.impressions} impr.</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(product)}
                    className={`rounded-full border px-3 py-0.5 text-[10px] uppercase tracking-[0.14em] ${
                      product.active
                        ? 'border-burgundy bg-blushSoft text-burgundy'
                        : 'border-dusty text-wine/65'
                    }`}
                  >
                    {product.active ? 'Active' : 'Paused'}
                  </button>
                  <a
                    href={product.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open affiliate link for ${product.title}`}
                    className="p-1.5 text-wine/70 hover:text-burgundy"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    aria-label={`Edit ${product.title}`}
                    onClick={() => onEdit(product)}
                    className="p-1.5 text-wine/70 hover:text-burgundy"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${product.title}`}
                    onClick={() => handleDelete(product)}
                    className="p-1.5 text-wine/70 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
