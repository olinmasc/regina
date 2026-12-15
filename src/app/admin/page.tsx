'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { LogOut, RefreshCw } from 'lucide-react';
import { AffiliateProduct, AnalyticsSummary } from '@/types';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AnalyticsDashboard } from '@/components/admin/AnalyticsDashboard';
import { ProductCatalogManager } from '@/components/admin/ProductCatalogManager';
import { ProductFormDrawer } from '@/components/admin/ProductFormDrawer';

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [tab, setTab] = useState<'analytics' | 'catalog' | 'consultations'>(
    'analytics'
  );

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
        fetchPortalData();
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
    <div className="min-h-screen bg-blush text-wine/85">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-10 md:px-10 md:py-14">
        {!authChecked ? (
          <div className="py-20 text-center text-xs uppercase tracking-[0.24em] text-rose">
            Verifying Atelier Access...
          </div>
        ) : !authenticated ? (
          <AdminLogin
            onSuccess={() => {
              setAuthenticated(true);
              fetchPortalData();
            }}
          />
        ) : (
          <div className="space-y-8">
            {/* Portal Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-dusty pb-6 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-burgundy">
                  Regina Pinto · Monetization Studio
                </p>
                <h1 className="mt-1 font-serif text-3xl font-light text-wine md:text-4xl">
                  Affiliate &amp; Conversion Dashboard
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={fetchPortalData}
                  className="inline-flex items-center gap-2 rounded-full border border-dusty bg-blushSoft px-4 py-2 text-xs uppercase tracking-[0.16em] text-wine hover:border-burgundy"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${
                      loadingData ? 'animate-spin' : ''
                    }`}
                  />
                  <span>Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-full border border-dusty px-4 py-2 text-xs uppercase tracking-[0.16em] text-wine/75 hover:border-burgundy hover:text-wine"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="no-scrollbar flex items-center gap-6 overflow-x-auto border-b border-dusty">
              {(
                [
                  { id: 'analytics', label: 'Analytics & CTR' },
                  {
                    id: 'catalog',
                    label: `Affiliate Catalog (${products.length})`,
                  },
                  {
                    id: 'consultations',
                    label: `Consultations (${
                      analytics?.recentConsultations.length ?? 0
                    })`,
                  },
                ] as const
              ).map((t) => {
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`relative whitespace-nowrap pb-3 text-xs uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? 'font-medium text-wine'
                        : 'text-wine/70 hover:text-burgundy'
                    }`}
                  >
                    {t.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-burgundy" />
                    )}
                  </button>
                );
              })}
            </div>

            {tab === 'analytics' && analytics && (
              <AnalyticsDashboard analytics={analytics} />
            )}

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
                onRefresh={fetchPortalData}
              />
            )}

            {tab === 'consultations' && analytics && (
              <div className="space-y-4">
                {analytics.recentConsultations.length === 0 ? (
                  <p className="text-sm text-wine/75">
                    No consultation inquiries yet.
                  </p>
                ) : (
                  analytics.recentConsultations.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-2xl border border-dusty bg-blushSoft p-5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-burgundy">
                            {c.service}
                          </span>
                          <h3 className="mt-1 font-serif text-2xl text-wine">
                            {c.name}
                          </h3>
                        </div>
                        <span className="text-xs text-wine/70">
                          Preferred: {c.preferredDate}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-wine/75">
                        {c.email} · {c.phone}
                      </p>
                      {c.notes && (
                        <p className="mt-3 border-t border-dusty pt-3 text-sm text-wine">
                          {c.notes}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />

      <ProductFormDrawer
        open={drawerOpen}
        editingProduct={editingProduct}
        onClose={() => setDrawerOpen(false)}
        onSaved={fetchPortalData}
      />
    </div>
  );
}
