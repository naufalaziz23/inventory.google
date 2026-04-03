'use client';

interface StatusBadgeProps {
  status: string;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusClass = (s: string) => {
    switch (s.toLowerCase()) {
      case 'confirmed':
      case 'delivered':
      case 'active':
        return 'badge-success';
      case 'pending':
        return 'badge-warning';
      case 'shipped':
        return 'badge-info';
      case 'cancelled':
      case 'inactive':
        return 'badge-danger';
      default:
        return 'badge-neutral';
    }
  };

  return (
    <span className={`badge ${getStatusClass(status)}`}>
      {status}
    </span>
  );
}

export function StockBadge({ stock }: { stock: number }) {
  let level = 'high';
  let label = 'In Stock';

  if (stock === 0) {
    level = 'low';
    label = 'Out of Stock';
  } else if (stock <= 5) {
    level = 'low';
    label = 'Very Low';
  } else if (stock <= 20) {
    level = 'medium';
    label = 'Low Stock';
  }

  return (
    <div className="flex items-center">
      <span className={`stock-dot ${level}`}></span>
      <span className="text-secondary" style={{ fontSize: '0.85rem' }}>
        {stock} <span className="text-tertiary">({label})</span>
      </span>
    </div>
  );
}
