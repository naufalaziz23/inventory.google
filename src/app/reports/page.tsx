'use client';

import { useEffect, useState } from 'react';
import { getReportData } from '@/lib/api';
import { ReportData } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import StatsCard from '@/components/StatsCard';

export default function Reports() {
  const [data, setData] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getReportData().then(setData).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center" style={{ height: '60vh' }}>
        <p className="text-secondary">Generating reports…</p>
      </div>
    );
  }

  if (!data) return <div>No data available</div>;

  const categoryEntries = Object.entries(data.categoryRevenue).sort((a, b) => b[1] - a[1]);
  const maxRevenue = Math.max(...categoryEntries.map(([, v]) => v), 1);

  return (
    <div className="animate-fadeIn">
      <div className="page-header">
        <h1>Reports <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>&amp;</em> Analytics</h1>
        <p>In-depth financial breakdown and inventory valuation.</p>
      </div>

      {/* KPI row */}
      <div className="grid-3 mb-lg">
        <StatsCard icon="🏦" label="Total Lifetime Revenue" value={formatCurrency(data.totalRevenue)} color="success" animateValue={false} />
        <StatsCard icon="📦" label="Total Orders" value={data.totalOrders} color="primary" />
        <StatsCard icon="📈" label="Avg. Order Value" value={formatCurrency(data.totalOrders > 0 ? data.totalRevenue / data.totalOrders : 0)} color="accent" animateValue={false} />
      </div>

      <div className="grid-2">
        {/* Category Revenue — horizontal bar chart (actually readable) */}
        <div className="card">
          <div className="card-header mb-md">
            <h3>Revenue by Category</h3>
          </div>
          <div className="card-body" style={{ paddingTop: 0 }}>
            {categoryEntries.map(([cat, rev]) => (
              <div key={cat} style={{ marginBottom: '18px' }}>
                <div className="flex justify-between items-center mb-sm">
                  <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--ink-2)' }}>{cat}</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--ink)', fontFamily: 'var(--font-display)' }}>
                    {formatCurrency(rev)}
                  </span>
                </div>
                <div style={{ height: '8px', background: 'var(--surface)', borderRadius: '8px', overflow: 'hidden' }}>
                  <div
                    style={{
                      width: `${(rev / maxRevenue) * 100}%`,
                      height: '100%',
                      background: 'linear-gradient(90deg, var(--rose), var(--violet))',
                      borderRadius: '8px',
                      transition: 'width 0.9s cubic-bezier(0.34,1.56,0.64,1)',
                    }}
                  />
                </div>
              </div>
            ))}
            {categoryEntries.length === 0 && (
              <p className="text-muted text-center py-lg">No sales data available.</p>
            )}
          </div>
        </div>

        {/* Inventory Valuation */}
        <div className="flex-col gap-md">
          <div className="card" style={{ flex: 1 }}>
            <div className="card-header"><h3>Inventory Valuation</h3></div>
            <div className="card-body">
              <div className="flex justify-between items-center pb-md mb-md border-b">
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Total Retail Value</span>
                  <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--emerald)', marginTop: '4px' }}>
                    {formatCurrency(data.inventoryValue)}
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pb-md mb-md border-b">
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Total Cost (COGS)</span>
                  <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--amber)', marginTop: '4px' }}>
                    {formatCurrency(data.inventoryCost)}
                  </div>
                </div>
              </div>

              <div style={{ background: 'linear-gradient(135deg, rgba(232,67,147,0.06), rgba(124,58,237,0.06))', borderRadius: 'var(--radius-md)', padding: '16px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Potential Profit</span>
                <div style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--rose)', marginTop: '4px' }}>
                  {formatCurrency(data.potentialProfit)}
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body" style={{ textAlign: 'center', padding: '24px' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--ink-3)', marginBottom: '14px' }}>Export full historical data as spreadsheet</p>
              <button className="btn btn-secondary w-full justify-center">
                ↓ Export to CSV
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
