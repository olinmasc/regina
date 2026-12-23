'use client';

import React, { useEffect, useState } from 'react';
import { Loader2, Upload, X } from 'lucide-react';
import {
  AestheticVibe,
  AffiliateProduct,
  BodyType,
  ProductCategory,
} from '@/types';
import { MEN_BODY_SHAPES, WOMEN_BODY_SHAPES } from '@/lib/body-shapes';

const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Top',
  'Bottom',
  'Outerwear',
  'Dress',
  'Footwear',
  'Bag',
  'Jewelry',
];

const STYLE_TAGS: AestheticVibe[] = [
  'Executive Power Dressing',
  'Old Money Minimalist',
  'Contemporary Chic',
  'Indo-Western Fusion',
  'Evening & Occasion',
];

interface ProductFormDrawerProps {
  open: boolean;
  editingProduct: AffiliateProduct | null;
  onClose: () => void;
  onSaved: () => void;
}

export function ProductFormDrawer({
  open,
  editingProduct,
  onClose,
  onSaved,
}: ProductFormDrawerProps) {
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Outerwear');
  const [bodyTypes, setBodyTypes] = useState<BodyType[]>(['hourglass', 'pear']);
  const [aestheticTags, setAestheticTags] = useState<AestheticVibe[]>([
    'Executive Power Dressing',
  ]);
  const [priceDisplay, setPriceDisplay] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [affiliateUrl, setAffiliateUrl] = useState('');
  const [stylingNote, setStylingNote] = useState('');
  const [active, setActive] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setTitle(editingProduct.title);
      setBrand(editingProduct.brand);
      setCategory(editingProduct.category);
      setBodyTypes(editingProduct.bodyTypes);
      setAestheticTags(editingProduct.aestheticTags);
      setPriceDisplay(editingProduct.priceDisplay);
      setImageUrl(editingProduct.imageUrl);
      setAffiliateUrl(editingProduct.affiliateUrl);
      setStylingNote(editingProduct.stylingNote);
      setActive(editingProduct.active);
    } else {
      setTitle('');
      setBrand('');
      setCategory('Outerwear');
      setBodyTypes(['hourglass', 'rectangle']);
      setAestheticTags(['Executive Power Dressing']);
      setPriceDisplay('');
      setImageUrl('');
      setAffiliateUrl('');
      setStylingNote('');
      setActive(true);
    }
    setError('');
  }, [editingProduct, open]);

  if (!open) return null;

  const toggleBodyType = (bt: BodyType) => {
    setBodyTypes((prev) =>
      prev.includes(bt)
        ? prev.length > 1
          ? prev.filter((item) => item !== bt)
          : prev
        : [...prev, bt]
    );
  };

  const toggleAesthetic = (tag: AestheticVibe) => {
    setAestheticTags((prev) =>
      prev.includes(tag)
        ? prev.length > 1
          ? prev.filter((item) => item !== tag)
          : prev
        : [...prev, tag]
    );
  };

  const handleImageUpload = async (file: File) => {
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Image upload failed.');
      } else {
        setImageUrl(data.url);
      }
    } catch {
      setError('Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const endpoint = editingProduct
        ? `/api/admin/products/${editingProduct.id}`
        : '/api/admin/products';
      const method = editingProduct ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          brand,
          category,
          bodyTypes,
          aestheticTags,
          priceDisplay,
          imageUrl,
          affiliateUrl,
          stylingNote,
          active,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not save product.');
      } else {
        onSaved();
        onClose();
      }
    } catch {
      setError('Network error while saving product.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="ml-auto h-full w-full max-w-lg overflow-y-auto border-l border-line bg-cream p-6 md:p-8"
      >
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 className="font-serif text-2xl text-ink">
            {editingProduct ? 'Edit Product' : 'Add Product'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink hover:border-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-ink">Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Brand</label>
              <input
                type="text"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-ink">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
              >
                {PRODUCT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-ink">Price</label>
              <input
                type="text"
                required
                value={priceDisplay}
                onChange={(e) => setPriceDisplay(e.target.value)}
                className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink">Body Shapes</label>
            <p className="mt-1.5 text-[11px] font-medium uppercase tracking-wider text-muted">
              Women
            </p>
            <div className="mt-1 flex flex-wrap gap-2">
              {WOMEN_BODY_SHAPES.map((b) => {
                const selected = bodyTypes.includes(b.id);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => toggleBodyType(b.id)}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      selected
                        ? 'border-accent bg-accent text-white'
                        : 'border-line bg-surface text-muted hover:border-accent'
                    }`}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-[11px] font-medium uppercase tracking-wider text-muted">
              Men
            </p>
            <div className="mt-1 flex flex-wrap gap-2">
              {MEN_BODY_SHAPES.map((b) => {
                const selected = bodyTypes.includes(b.id);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => toggleBodyType(b.id)}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      selected
                        ? 'border-accent bg-accent text-white'
                        : 'border-line bg-surface text-muted hover:border-accent'
                    }`}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink">Style Tags</label>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {STYLE_TAGS.map((tag) => {
                const selected = aestheticTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleAesthetic(tag)}
                    className={`rounded-full border px-3 py-1 text-xs ${
                      selected
                        ? 'border-accent bg-accent/15 text-accent'
                        : 'border-line bg-surface text-muted hover:border-accent'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink">Product Image</label>
            <div className="mt-1.5 flex items-center gap-3">
              {imageUrl && (
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="h-14 w-12 flex-shrink-0 rounded-lg border border-line object-cover"
                />
              )}
              <input
                type="text"
                required
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-2 text-xs text-ink hover:border-accent">
                {uploading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Upload className="h-3.5 w-3.5" />
                )}
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleImageUpload(f);
                  }}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink">Link URL</label>
            <input
              type="url"
              required
              value={affiliateUrl}
              onChange={(e) => setAffiliateUrl(e.target.value)}
              className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink">Short Note</label>
            <textarea
              rows={2}
              required
              value={stylingNote}
              onChange={(e) => setStylingNote(e.target.value)}
              className="mt-1 w-full rounded-xl border border-line bg-surface px-3 py-2 text-sm text-ink focus:border-accent focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-ink">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
              className="h-4 w-4 accent-accent"
            />
            <span>Active</span>
          </label>

          {error && <p className="text-sm text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={saving || uploading}
            className="w-full rounded-full bg-accent py-3 text-sm font-medium text-white hover:bg-accentDark disabled:opacity-50"
          >
            {saving
              ? 'Saving...'
              : editingProduct
                ? 'Save changes'
                : 'Add product'}
          </button>
        </form>
      </div>
    </div>
  );
}
