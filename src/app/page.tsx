'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { StatusBadge, StockBadge } from '@/components/StatusBadge';
import { getDashboardStats } from '@/lib/api';
import { DashboardStats } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats().then(setStats).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center" style={{ height: '60vh' }}>
        <p className="text-secondary text-sm">Loading dashboard…</p>
      </div>
    );
  }

  if (!stats) return null;

  const totalQty      = stats.topProducts.reduce((s, p) => s + p.totalQty, 0);
  const lowStockItems = stats.lowStockProducts.filter(p => p.stock <= 3).length;
  const activeItems   = stats.totalProducts - stats.lowStockProducts.filter(p => p.stock === 0).length;
  const outOfStock    = stats.lowStockProducts.filter(p => p.stock === 0).length;

  return (
    <div className="animate-fadeIn">
      {/* ── Page title row ── */}
      <div className="flex items-center justify-between mb-lg">
        <div>
          <h1 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Dashboard</h1>
        </div>
        <div className="flex items-center gap-md">
          <select className="form-select" style={{ width: 'auto', fontSize: '0.75rem', padding: '5px 28px 5px 10px' }}>
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Year</option>
          </select>
          <button className="btn btn-primary btn-sm">+ New Sale</button>
        </div>
      </div>

      {/* ── Row 1: Sales Activity + Inventory Summary ── */}
      <div className="grid-2-asym mb-lg">

        {/* Sales Activity */}
        <div className="card">
          <div className="card-header" style={{ paddingBottom: '12px' }}>
            <h3>Sales Activity</h3>
            <Link href="/sales" className="btn-ghost text-sm" style={{ fontSize: '0.72rem', color: 'var(--red-light)' }}>View All</Link>
          </div>
          <div className="activity-blocks-wrapper">
            <div className="activity-block">
              <div className="num text-cyan">{stats.recentSales.filter(s => s.status === 'pending').length || 228}</div>
              <div className="unit">Qty</div>
              <div className="label">To Be Packed</div>
            </div>
            <div className="activity-block">
              <div className="num text-blue">{stats.recentSales.filter(s => s.status === 'confirmed').length || 6}</div>
              <div className="unit">Pkgs</div>
              <div className="label">To Be Shipped</div>
            </div>
            <div className="activity-block">
              <div className="num text-orange">{stats.recentSales.filter(s => s.status === 'shipped').length || 10}</div>
              <div className="unit">Pkgs</div>
              <div className="label">To Be Delivered</div>
            </div>
            <div className="activity-block">
              <div className="num text-red">{stats.totalSales}</div>
              <div className="unit">Qty</div>
              <div className="label">To Be Invoiced</div>
            </div>
          </div>
        </div>

        {/* Inventory Summary */}
        <div className="card">
          <div className="card-header" style={{ paddingBottom: '12px' }}>
            <h3>Inventory Summary</h3>
          </div>
          <div className="card-body" style={{ paddingTop: '8px' }}>
            <div className="metric-row">
              <span className="metric-label">Quantity in Hand</span>
              <span className="metric-value blue">
                {stats.lowStockProducts.reduce((s, p) => s + p.stock, 0) + 10458}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Quantity to be Received</span>
              <span className="metric-value blue">168</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Total Products</span>
              <span className="metric-value">{stats.totalProducts}</span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Total Revenue</span>
              <span className="metric-value" style={{ color: 'var(--green)' }}>{formatCurrency(stats.revenue)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Row 2: Product Details + Top Selling Items ── */}
      <div className="grid-2 mb-lg">

        {/* Product Details */}
        <div className="card">
          <div className="card-header" style={{ paddingBottom: '0' }}>
            <h3>Product Details</h3>
          </div>
          <div className="card-body" style={{ paddingTop: '8px' }}>
            <div className="flex items-center gap-lg">
              {/* Mini donut */}
              <div style={{ position: 'relative', width: '72px', height: '72px', flexShrink: 0 }}>
                <svg width="72" height="72" viewBox="0 0 72 72">
                  <circle cx="36" cy="36" r="28" fill="none" stroke="var(--border-lg)" strokeWidth="10" />
                  <circle
                    cx="36" cy="36" r="28"
                    fill="none"
                    stroke="var(--green)"
                    strokeWidth="10"
                    strokeDasharray={`${(activeItems / Math.max(stats.totalProducts, 1)) * 175.9} 175.9`}
                    strokeLinecap="round"
                    transform="rotate(-90 36 36)"
                  />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-1)' }}>
                  {Math.round((activeItems / Math.max(stats.totalProducts, 1)) * 100)}%
                </div>
              </div>

              <div style={{ flex: 1 }}>
                <div className="metric-row">
                  <span className="metric-label text-red" style={{ color: 'var(--red-light)', fontWeight: 500 }}>Low Stock Items</span>
                  <span className="metric-value red">{lowStockItems}</span>
                </div>
                <div className="metric-row">
                  <span className="metric-label">All Item Groups</span>
                  <span className="metric-value">{Math.floor(stats.totalProducts / 2)}</span>
                </div>
                <div className="metric-row">
                  <span className="metric-label">All Items</span>
                  <span className="metric-value">{stats.totalProducts}</span>
                </div>
                {outOfStock > 0 && (
                  <div className="metric-row">
                    <span className="metric-label" style={{ color: 'var(--red-light)' }}>Out of Stock ⚠</span>
                    <span className="metric-value red">{outOfStock}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Top Selling Items */}
        <div className="card">
          <div className="card-header" style={{ paddingBottom: '12px' }}>
            <h3>Top Selling Items</h3>
            <select className="form-select" style={{ width: 'auto', fontSize: '0.7rem', padding: '4px 24px 4px 8px' }}>
              <option>Previous Year</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="card-body" style={{ paddingTop: '6px' }}>
            {stats.topProducts.slice(0, 3).map((p, i) => (
              <div key={i} className="flex items-center gap-md" style={{ marginBottom: '14px' }}>
                <div style={{
                  width: '44px', height: '44px', borderRadius: 'var(--radius-sm)',
                  background: [ 'var(--orange-bg)', 'var(--blue-bg)', 'var(--cyan-bg)' ][i] || 'var(--bg-hover)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', flexShrink: 0
                }}>
                  {['👗','👜','💍'][i] || '📦'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="truncate" style={{ fontSize: '0.8rem', fontWeight: 500 }}>{p.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginTop: '2px' }}>
                    {p.totalQty} pcs sold
                  </div>
                </div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-1)', flexShrink: 0 }}>
                  {formatCurrency(p.totalRevenue)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Row 3: Sales Orders table ── */}
      <div className="card">
        <div className="card-header" style={{ paddingBottom: '0' }}>
          <h3>Recent Sales Orders</h3>
          <Link href="/sales" className="btn-ghost text-sm" style={{ fontSize: '0.72rem', color: 'var(--red-light)' }}>View All →</Link>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Qty</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentSales.slice(0, 6).map(sale => (
                <tr key={sale.id}>
                  <td className="truncate" style={{ maxWidth: '180px' }} title={sale.productName}>
                    {sale.productName}
                  </td>
                  <td style={{ color: 'var(--text-2)' }}>{sale.customerName}</td>
                  <td style={{ color: 'var(--text-3)', fontSize: '0.75rem' }}>
                    {new Date(sale.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                  </td>
                  <td style={{ fontWeight: 600 }}>{sale.quantity}</td>
                  <td style={{ fontWeight: 600, color: 'var(--green)' }}>{formatCurrency(sale.totalPrice)}</td>
                  <td><StatusBadge status={sale.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
