'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Bell, LogOut, Mail, MessageCircle, RefreshCw } from 'lucide-react';
import { AffiliateProduct, AnalyticsSummary } from '@/types';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AnalyticsDashboard } from '@/components/admin/AnalyticsDashboard';
import { ProductCatalogManager } from '@/components/admin/ProductCatalogManager';
import { ProductFormDrawer } from '@/components/admin/ProductFormDrawer';
import { TabPillGlide } from '@/components/motion';

type AdminTab = 'catalog' | 'analytics' | 'consultations';

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [tab, setTab] = useState<AdminTab>('catalog');

  const [analytics, setAnalytics] = useState<AnalyticsSummary | null>(null);
  const [products, setProducts] = useState<AffiliateProduct[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AffiliateProduct | null>(
    null
  );

  const fetchPortalData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [analyticsRes, productsRes] = await Promise.all([
        fetch('/api/admin/analytics'),
        fetch('/api/admin/products'),
      ]);
      if (analyticsRes.ok) {
        const aJson = await analyticsRes.json();
        setAnalytics(aJson.analytics);
      }
      if (productsRes.ok) {
        const pJson = await productsRes.json();
        setProducts(pJson.products);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      const res = await fetch('/api/admin/auth');
      const data = await res.json();
      setAuthenticated(Boolean(data.authenticated));
      setAuthChecked(true);
      if (data.authenticated) {
        void fetchPortalData();
      }
    })();
  }, [fetchPortalData]);

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setAnalytics(null);
    setProducts([]);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12">
      {!authChecked ? (
        <p className="py-16 text-center text-sm text-muted">Loading...</p>
      ) : !authenticated ? (
        <AdminLogin
          onSuccess={() => {
            setAuthenticated(true);
            void fetchPortalData();
          }}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-accent"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to site</span>
              </Link>
              <h1 className="mt-1 font-serif text-3xl font-medium text-ink sm:text-4xl">
                Admin Portal
              </h1>
              <p className="mt-1 text-sm text-muted">
                Manage affiliate product links, track clicks &amp; CTR, and read
                consultation messages.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void fetchPortalData()}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-accent"
              >
                <RefreshCw
                  className={`h-4 w-4 ${loadingData ? 'animate-spin' : ''}`}
                />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:text-ink"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </button>
            </div>
          </div>

          <TabPillGlide<AdminTab>
            layoutId="admin-portal-tabs"
            ariaLabel="Admin dashboard sections"
            value={tab}
            onChange={setTab}
            options={[
              {
                id: 'catalog',
                label: 'Affiliate Catalog',
                count: products.length,
              },
              {
                id: 'analytics',
                label: 'Clicks & CTR',
                count: analytics?.totalClicks ?? 0,
              },
              {
                id: 'consultations',
                label: 'Messages',
                count: analytics?.recentConsultations.length ?? 0,
              },
            ]}
          />

          {tab === 'catalog' && (
            <ProductCatalogManager
              products={products}
              onAdd={() => {
                setEditingProduct(null);
                setDrawerOpen(true);
              }}
              onEdit={(prod) => {
                setEditingProduct(prod);
                setDrawerOpen(true);
              }}
              onRefresh={() => void fetchPortalData()}
            />
          )}

          {tab === 'analytics' && analytics && (
            <AnalyticsDashboard analytics={analytics} />
          )}

          {tab === 'consultations' && analytics && (
            <div className="space-y-4">
              {analytics.recentConsultations.length === 0 ? (
                <div className="rounded-2xl border border-line bg-surface p-8 text-center text-sm text-muted">
                  No consultation messages yet.
                </div>
              ) : (
                analytics.recentConsultations.map((c) => {
                  const digits = c.phone.replace(/[^\d]/g, '');
                  const waNumber =
                    digits.length === 10
                      ? `91${digits}`
                      : digits.length >= 11
                        ? digits
                        : '';
                  return (
                    <div
                      key={c.id}
                      className="rounded-2xl border border-line bg-surface p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-serif text-xl text-ink">{c.name}</h2>
                        <div className="flex flex-wrap items-center gap-2">
                          {c.notifiedVia && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                              <Bell className="h-3 w-3" />
                              <span>Notified: {c.notifiedVia}</span>
                            </span>
                          )}
                          <span className="rounded-full bg-blush px-3 py-0.5 text-xs font-medium text-accent">
                            {c.service}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1 text-sm text-muted">
                        {c.email} · {c.phone} · Preferred: {c.preferredDate}
                      </p>
                      {c.notes && (
                        <p className="mt-3 border-t border-line pt-3 text-sm text-ink">
                          {c.notes}
                        </p>
                      )}
                      <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
                        <a
                          href={`mailto:${c.email}?subject=${encodeURIComponent(`Re: ${c.service} — Regina Pinto`)}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream px-3.5 py-1.5 text-xs font-medium text-ink hover:border-accent hover:text-accent"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Reply via Email</span>
                        </a>
                        {waNumber && (
                          <a
                            href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`Hi ${c.name}, thank you for reaching out about ${c.service}.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-white hover:bg-accentDark"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Reply on WhatsApp</span>
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}
        </div>
      )}

      <ProductFormDrawer
        open={drawerOpen}
        editingProduct={editingProduct}
        onClose={() => setDrawerOpen(false)}
        onSaved={() => void fetchPortalData()}
      />
    </section>
  );
}
