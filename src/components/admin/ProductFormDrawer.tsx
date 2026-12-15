'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader2, Upload, X } from 'lucide-react';
import {
  AestheticVibe,
  AffiliateProduct,
  BodyType,
  ProductCategory,
} from '@/types';
import { AESTHETIC_VIBES, BODY_TYPE_LIST } from '@/lib/silhouettes';

const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Top',
  'Bottom',
  'Outerwear',
  'Dress',
  'Footwear',
  'Bag',
  'Jewelry',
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
  const [imageUrl, setImageUrl] = useState('/images/prod-camel-blazer.jpg');
  const [affiliateUrl, setAffiliateUrl] = useState('https://luxe.ajio.com/');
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
      setAestheticTags(['Executive Power Dressing', 'Old Money Minimalist']);
      setPriceDisplay('₹22,500');
      setImageUrl('/images/prod-camel-blazer.jpg');
      setAffiliateUrl('https://luxe.ajio.com/');
      setStylingNote('');
      setActive(true);
    }
    setError('');
  }, [editingProduct, open]);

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
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-wine/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="ml-auto h-full w-full max-w-lg overflow-y-auto border-l border-dusty bg-blush p-6 md:p-8"
          >
            <div className="flex items-center justify-between border-b border-dusty pb-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-burgundy">
                  Affiliate Catalog
                </p>
                <h2 className="mt-1 font-serif text-2xl text-wine">
                  {editingProduct ? 'Edit Affiliate Piece' : 'Add New Affiliate Piece'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-dusty text-wine hover:border-burgundy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-wine/75">
                    Product Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Tailored Camel Trench"
                    className="mt-1 w-full rounded-xl border border-dusty bg-blushSoft px-3 py-2 text-sm text-wine focus:border-burgundy focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-wine/75">
                    Brand
                  </label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Massimo Dutti"
                    className="mt-1 w-full rounded-xl border border-dusty bg-blushSoft px-3 py-2 text-sm text-wine focus:border-burgundy focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-wine/75">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ProductCategory)
                    }
                    className="mt-1 w-full rounded-xl border border-dusty bg-blushSoft px-3 py-2 text-sm text-wine focus:border-burgundy focus:outline-none"
                  >
                    {PRODUCT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-wine/75">
                    Price Display
                  </label>
                  <input
                    type="text"
                    required
                    value={priceDisplay}
                    onChange={(e) => setPriceDisplay(e.target.value)}
                    placeholder="₹18,900"
                    className="mt-1 w-full rounded-xl border border-dusty bg-blushSoft px-3 py-2 text-sm text-wine focus:border-burgundy focus:outline-none"
                  />
                </div>
              </div>

              {/* Body Types Multi-select */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-wine/75">
                  Recommended Body Types
                </label>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {BODY_TYPE_LIST.map((b) => {
                    const selected = bodyTypes.includes(b.id);
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => toggleBodyType(b.id)}
                        className={`rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.12em] transition-colors ${
                          selected
                            ? 'border-burgundy bg-burgundy text-blush'
                            : 'border-dusty bg-blush text-wine/75 hover:border-burgundy'
                        }`}
                      >
                        {b.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Aesthetic Tags Multi-select */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-wine/75">
                  Aesthetic Tags
                </label>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {AESTHETIC_VIBES.map((a) => {
                    const selected = aestheticTags.includes(a.id);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => toggleAesthetic(a.id)}
                        className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
                          selected
                            ? 'border-burgundy bg-dusty font-medium text-wine'
                            : 'border-dusty bg-blush text-wine/75 hover:border-burgundy'
                        }`}
                      >
                        {a.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Product Image URL or Upload */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-wine/75">
                  Product Image (URL or Upload)
                </label>
                <div className="mt-1.5 flex items-center gap-3">
                  <img
                    src={imageUrl || '/images/prod-camel-blazer.jpg'}
                    alt="Preview"
                    className="h-14 w-12 flex-shrink-0 rounded-lg border border-dusty bg-blushSoft object-cover"
                  />
                  <input
                    type="text"
                    required
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="/images/prod-camel-blazer.jpg or https://..."
                    className="min-w-0 flex-1 rounded-xl border border-dusty bg-blushSoft px-3 py-2 text-xs text-wine focus:border-burgundy focus:outline-none"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-dusty bg-blushSoft px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-wine hover:border-burgundy">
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

              {/* Affiliate URL */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-wine/75">
                  Affiliate URL (Ajio Luxe, Nykaa Fashion, Myntra, Zara, LTK)
                </label>
                <input
                  type="url"
                  required
                  value={affiliateUrl}
                  onChange={(e) => setAffiliateUrl(e.target.value)}
                  placeholder="https://luxe.ajio.com/..."
                  className="mt-1 w-full rounded-xl border border-dusty bg-blushSoft px-3 py-2 text-sm text-wine focus:border-burgundy focus:outline-none"
                />
              </div>

              {/* Styling Note */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-wine/75">
                  Regina’s Styling Note
                </label>
                <textarea
                  rows={2}
                  required
                  value={stylingNote}
                  onChange={(e) => setStylingNote(e.target.value)}
                  placeholder="Explain how this piece elevates proportions..."
                  className="mt-1 w-full rounded-xl border border-dusty bg-blushSoft px-3 py-2 text-sm text-wine focus:border-burgundy focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2.5 text-xs text-wine">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="h-4 w-4 accent-burgundy"
                />
                <span>Active for AI Stylist &amp; Archive Matching</span>
              </label>

              {error && <p className="text-xs text-red-700">{error}</p>}

              <button
                type="submit"
                disabled={saving || uploading}
                className="w-full rounded-full bg-burgundy py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-blush transition-colors hover:bg-wine disabled:opacity-50"
              >
                {saving
                  ? 'Saving Piece...'
                  : editingProduct
                    ? 'Save Changes'
                    : 'Add to Affiliate Catalog'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
