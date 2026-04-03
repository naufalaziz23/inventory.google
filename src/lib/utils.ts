// Utility functions for the Inventory & Sales Management System

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(dateStr: string): string {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
  return num.toString();
}

export function generateSKU(category: string): string {
  const prefix = (category || 'PRD').substring(0, 3).toUpperCase();
  const num = Math.floor(Math.random() * 9000) + 1000;
  return `${prefix}-${num}`;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function getStockLevel(stock: number): 'high' | 'medium' | 'low' {
  if (stock > 10) return 'high';
  if (stock > 3) return 'medium';
  return 'low';
}

export function getStockLabel(stock: number): string {
  if (stock === 0) return 'Out of Stock';
  if (stock <= 3) return 'Very Low';
  if (stock <= 10) return 'Low Stock';
  return 'In Stock';
}

export function getSaleStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'confirmed': return 'success';
    case 'pending': return 'warning';
    case 'shipped': return 'info';
    case 'delivered': return 'success';
    case 'cancelled': return 'danger';
    default: return 'neutral';
  }
}

export function classNames(...classes: (string | boolean | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export const CATEGORIES = [
  'Dresses',
  'Tops',
  'Bottoms',
  'Outerwear',
  'Shoes',
  'Bags',
  'Accessories',
];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];

export const COLORS = [
  'Black', 'White', 'Navy', 'Beige', 'Pink', 'Red',
  'Blue', 'Green', 'Brown', 'Grey', 'Purple', 'Yellow',
];

export const SALE_STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
