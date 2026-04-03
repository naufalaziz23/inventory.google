// Mock fashion data for demo mode
import { Product, Sale, Category, Customer, DashboardStats, ReportData } from './types';

export const mockCategories: Category[] = [
  { id: 'cat1', name: 'Dresses', description: 'Elegant dresses for all occasions' },
  { id: 'cat2', name: 'Tops', description: 'Blouses, shirts, and casual tops' },
  { id: 'cat3', name: 'Bottoms', description: 'Pants, skirts, and shorts' },
  { id: 'cat4', name: 'Outerwear', description: 'Jackets, blazers, and coats' },
  { id: 'cat5', name: 'Shoes', description: 'Heels, sneakers, and sandals' },
  { id: 'cat6', name: 'Bags', description: 'Handbags, totes, and clutches' },
  { id: 'cat7', name: 'Accessories', description: 'Jewelry, scarves, and belts' },
];

export const mockProducts: Product[] = [
  {
    id: 'p1', sku: 'DRS-1001', name: 'Silk Wrap Midi Dress',
    category: 'Dresses', size: 'M', color: 'Navy',
    price: 899000, cost: 420000, stock: 12,
    imageUrl: '', status: 'active',
    createdAt: '2025-12-01T10:00:00Z', updatedAt: '2026-03-20T14:30:00Z'
  },
  {
    id: 'p2', sku: 'DRS-1002', name: 'Floral Maxi Dress',
    category: 'Dresses', size: 'S', color: 'Pink',
    price: 750000, cost: 340000, stock: 8,
    imageUrl: '', status: 'active',
    createdAt: '2025-12-05T10:00:00Z', updatedAt: '2026-03-18T09:00:00Z'
  },
  {
    id: 'p3', sku: 'TOP-2001', name: 'Satin V-Neck Blouse',
    category: 'Tops', size: 'L', color: 'White',
    price: 420000, cost: 180000, stock: 25,
    imageUrl: '', status: 'active',
    createdAt: '2026-01-10T10:00:00Z', updatedAt: '2026-03-22T11:00:00Z'
  },
  {
    id: 'p4', sku: 'TOP-2002', name: 'Oversized Linen Shirt',
    category: 'Tops', size: 'Free Size', color: 'Beige',
    price: 350000, cost: 150000, stock: 30,
    imageUrl: '', status: 'active',
    createdAt: '2026-01-15T10:00:00Z', updatedAt: '2026-03-15T10:00:00Z'
  },
  {
    id: 'p5', sku: 'BTM-3001', name: 'High-Waist Wide Leg Pants',
    category: 'Bottoms', size: 'M', color: 'Black',
    price: 520000, cost: 230000, stock: 18,
    imageUrl: '', status: 'active',
    createdAt: '2026-01-20T10:00:00Z', updatedAt: '2026-03-20T10:00:00Z'
  },
  {
    id: 'p6', sku: 'BTM-3002', name: 'Pleated Midi Skirt',
    category: 'Bottoms', size: 'S', color: 'Grey',
    price: 450000, cost: 190000, stock: 3,
    imageUrl: '', status: 'active',
    createdAt: '2026-02-01T10:00:00Z', updatedAt: '2026-03-28T10:00:00Z'
  },
  {
    id: 'p7', sku: 'OUT-4001', name: 'Cropped Tweed Blazer',
    category: 'Outerwear', size: 'M', color: 'Beige',
    price: 1250000, cost: 580000, stock: 6,
    imageUrl: '', status: 'active',
    createdAt: '2026-02-10T10:00:00Z', updatedAt: '2026-03-25T10:00:00Z'
  },
  {
    id: 'p8', sku: 'SHO-5001', name: 'Block Heel Strappy Sandals',
    category: 'Shoes', size: '38', color: 'Black',
    price: 680000, cost: 300000, stock: 15,
    imageUrl: '', status: 'active',
    createdAt: '2026-02-15T10:00:00Z', updatedAt: '2026-03-20T10:00:00Z'
  },
  {
    id: 'p9', sku: 'BAG-6001', name: 'Mini Crossbody Leather Bag',
    category: 'Bags', size: 'Free Size', color: 'Brown',
    price: 950000, cost: 400000, stock: 10,
    imageUrl: '', status: 'active',
    createdAt: '2026-03-01T10:00:00Z', updatedAt: '2026-03-28T10:00:00Z'
  },
  {
    id: 'p10', sku: 'BAG-6002', name: 'Canvas Tote Bag',
    category: 'Bags', size: 'Free Size', color: 'Beige',
    price: 280000, cost: 120000, stock: 40,
    imageUrl: '', status: 'active',
    createdAt: '2026-03-05T10:00:00Z', updatedAt: '2026-03-25T10:00:00Z'
  },
  {
    id: 'p11', sku: 'ACC-7001', name: 'Gold Layered Necklace Set',
    category: 'Accessories', size: 'Free Size', color: 'Yellow',
    price: 180000, cost: 60000, stock: 50,
    imageUrl: '', status: 'active',
    createdAt: '2026-03-10T10:00:00Z', updatedAt: '2026-03-28T10:00:00Z'
  },
  {
    id: 'p12', sku: 'ACC-7002', name: 'Silk Hair Scarf',
    category: 'Accessories', size: 'Free Size', color: 'Purple',
    price: 120000, cost: 40000, stock: 2,
    imageUrl: '', status: 'active',
    createdAt: '2026-03-12T10:00:00Z', updatedAt: '2026-03-30T10:00:00Z'
  },
  {
    id: 'p13', sku: 'DRS-1003', name: 'Velvet Cocktail Dress',
    category: 'Dresses', size: 'S', color: 'Red',
    price: 1100000, cost: 520000, stock: 4,
    imageUrl: '', status: 'active',
    createdAt: '2026-03-15T10:00:00Z', updatedAt: '2026-03-30T10:00:00Z'
  },
  {
    id: 'p14', sku: 'SHO-5002', name: 'White Platform Sneakers',
    category: 'Shoes', size: '39', color: 'White',
    price: 550000, cost: 250000, stock: 22,
    imageUrl: '', status: 'active',
    createdAt: '2026-03-18T10:00:00Z', updatedAt: '2026-03-28T10:00:00Z'
  },
  {
    id: 'p15', sku: 'TOP-2003', name: 'Ribbed Crop Tank Top',
    category: 'Tops', size: 'XS', color: 'Black',
    price: 150000, cost: 55000, stock: 0,
    imageUrl: '', status: 'active',
    createdAt: '2026-03-20T10:00:00Z', updatedAt: '2026-04-01T10:00:00Z'
  },
];

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(Math.floor(Math.random() * 12) + 8, Math.floor(Math.random() * 60));
  return d.toISOString();
}

export const mockSales: Sale[] = [
  { id: 's1', productId: 'p1', productName: 'Silk Wrap Midi Dress', quantity: 1, unitPrice: 899000, totalPrice: 899000, customerName: 'Rina Amelia', customerEmail: 'rina@email.com', status: 'delivered', notes: '', createdAt: daysAgo(0) },
  { id: 's2', productId: 'p3', productName: 'Satin V-Neck Blouse', quantity: 2, unitPrice: 420000, totalPrice: 840000, customerName: 'Dina Putri', customerEmail: 'dina@email.com', status: 'shipped', notes: 'Gift wrapped', createdAt: daysAgo(0) },
  { id: 's3', productId: 'p9', productName: 'Mini Crossbody Leather Bag', quantity: 1, unitPrice: 950000, totalPrice: 950000, customerName: 'Sari Wulandari', customerEmail: 'sari@email.com', status: 'confirmed', notes: '', createdAt: daysAgo(1) },
  { id: 's4', productId: 'p11', productName: 'Gold Layered Necklace Set', quantity: 3, unitPrice: 180000, totalPrice: 540000, customerName: 'Mega Lestari', customerEmail: 'mega@email.com', status: 'delivered', notes: '', createdAt: daysAgo(1) },
  { id: 's5', productId: 'p5', productName: 'High-Waist Wide Leg Pants', quantity: 1, unitPrice: 520000, totalPrice: 520000, customerName: 'Anisa Rahmah', customerEmail: 'anisa@email.com', status: 'confirmed', notes: '', createdAt: daysAgo(2) },
  { id: 's6', productId: 'p7', productName: 'Cropped Tweed Blazer', quantity: 1, unitPrice: 1250000, totalPrice: 1250000, customerName: 'Lisa Permata', customerEmail: 'lisa@email.com', status: 'delivered', notes: 'Express shipping', createdAt: daysAgo(2) },
  { id: 's7', productId: 'p14', productName: 'White Platform Sneakers', quantity: 2, unitPrice: 550000, totalPrice: 1100000, customerName: 'Yuni Pratama', customerEmail: 'yuni@email.com', status: 'shipped', notes: '', createdAt: daysAgo(3) },
  { id: 's8', productId: 'p2', productName: 'Floral Maxi Dress', quantity: 1, unitPrice: 750000, totalPrice: 750000, customerName: 'Rini Handayani', customerEmail: 'rini@email.com', status: 'pending', notes: '', createdAt: daysAgo(3) },
  { id: 's9', productId: 'p10', productName: 'Canvas Tote Bag', quantity: 4, unitPrice: 280000, totalPrice: 1120000, customerName: 'Dewi Anggraini', customerEmail: 'dewi@email.com', status: 'delivered', notes: 'Bulk order', createdAt: daysAgo(4) },
  { id: 's10', productId: 'p8', productName: 'Block Heel Strappy Sandals', quantity: 1, unitPrice: 680000, totalPrice: 680000, customerName: 'Fitri Ayu', customerEmail: 'fitri@email.com', status: 'confirmed', notes: '', createdAt: daysAgo(4) },
  { id: 's11', productId: 'p13', productName: 'Velvet Cocktail Dress', quantity: 1, unitPrice: 1100000, totalPrice: 1100000, customerName: 'Tania Susilo', customerEmail: 'tania@email.com', status: 'delivered', notes: '', createdAt: daysAgo(5) },
  { id: 's12', productId: 'p4', productName: 'Oversized Linen Shirt', quantity: 2, unitPrice: 350000, totalPrice: 700000, customerName: 'Maya Indah', customerEmail: 'maya@email.com', status: 'shipped', notes: '', createdAt: daysAgo(5) },
  { id: 's13', productId: 'p11', productName: 'Gold Layered Necklace Set', quantity: 5, unitPrice: 180000, totalPrice: 900000, customerName: 'Bunga Safitri', customerEmail: 'bunga@email.com', status: 'delivered', notes: 'Wedding gifts', createdAt: daysAgo(6) },
  { id: 's14', productId: 'p1', productName: 'Silk Wrap Midi Dress', quantity: 1, unitPrice: 899000, totalPrice: 899000, customerName: 'Citra Maharani', customerEmail: 'citra@email.com', status: 'cancelled', notes: 'Wrong size', createdAt: daysAgo(6) },
  { id: 's15', productId: 'p6', productName: 'Pleated Midi Skirt', quantity: 1, unitPrice: 450000, totalPrice: 450000, customerName: 'Laras Pertiwi', customerEmail: 'laras@email.com', status: 'delivered', notes: '', createdAt: daysAgo(6) },
];

export const mockCustomers: Customer[] = [
  { id: 'c1', name: 'Rina Amelia', email: 'rina@email.com', phone: '081234567890', address: 'Jakarta Selatan', totalOrders: 5, createdAt: '2025-10-01T10:00:00Z' },
  { id: 'c2', name: 'Dina Putri', email: 'dina@email.com', phone: '081234567891', address: 'Bandung', totalOrders: 3, createdAt: '2025-11-15T10:00:00Z' },
  { id: 'c3', name: 'Sari Wulandari', email: 'sari@email.com', phone: '081234567892', address: 'Surabaya', totalOrders: 8, createdAt: '2025-09-20T10:00:00Z' },
  { id: 'c4', name: 'Mega Lestari', email: 'mega@email.com', phone: '081234567893', address: 'Yogyakarta', totalOrders: 2, createdAt: '2026-01-05T10:00:00Z' },
  { id: 'c5', name: 'Anisa Rahmah', email: 'anisa@email.com', phone: '081234567894', address: 'Semarang', totalOrders: 4, createdAt: '2025-12-20T10:00:00Z' },
  { id: 'c6', name: 'Lisa Permata', email: 'lisa@email.com', phone: '081234567895', address: 'Jakarta Pusat', totalOrders: 6, createdAt: '2025-08-10T10:00:00Z' },
  { id: 'c7', name: 'Yuni Pratama', email: 'yuni@email.com', phone: '081234567896', address: 'Bali', totalOrders: 1, createdAt: '2026-03-01T10:00:00Z' },
  { id: 'c8', name: 'Rini Handayani', email: 'rini@email.com', phone: '081234567897', address: 'Malang', totalOrders: 3, createdAt: '2025-11-01T10:00:00Z' },
];

export function getMockDashboardStats(): DashboardStats {
  const activeSales = mockSales.filter(s => s.status !== 'cancelled');
  const revenue = activeSales.reduce((sum, s) => sum + s.totalPrice, 0);

  const now = new Date();
  const revenueChart = [];
  for (let d = 6; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const dateStr = date.toISOString().split('T')[0];
    const daySales = activeSales.filter(s => s.createdAt.startsWith(dateStr));
    const dayRevenue = daySales.reduce((sum, s) => sum + s.totalPrice, 0);
    revenueChart.push({ date: dateStr, revenue: dayRevenue, sales: daySales.length });
  }

  const productSalesMap: Record<string, { name: string; totalQty: number; totalRevenue: number }> = {};
  activeSales.forEach(s => {
    if (!productSalesMap[s.productName]) {
      productSalesMap[s.productName] = { name: s.productName, totalQty: 0, totalRevenue: 0 };
    }
    productSalesMap[s.productName].totalQty += s.quantity;
    productSalesMap[s.productName].totalRevenue += s.totalPrice;
  });

  const topProducts = Object.values(productSalesMap)
    .sort((a, b) => b.totalRevenue - a.totalRevenue)
    .slice(0, 5);

  const lowStockProducts = mockProducts.filter(p => p.stock <= 5);

  return {
    totalProducts: mockProducts.length,
    totalSales: activeSales.length,
    revenue,
    lowStockCount: lowStockProducts.length,
    lowStockProducts,
    revenueChart,
    topProducts,
    recentSales: [...mockSales].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8),
  };
}

export function getMockReportData(): ReportData {
  const activeSales = mockSales.filter(s => s.status !== 'cancelled');
  const categoryRevenue: Record<string, number> = {};
  activeSales.forEach(s => {
    const product = mockProducts.find(p => p.id === s.productId);
    const cat = product?.category || 'Unknown';
    categoryRevenue[cat] = (categoryRevenue[cat] || 0) + s.totalPrice;
  });

  const inventoryValue = mockProducts.reduce((sum, p) => sum + p.price * p.stock, 0);
  const inventoryCost = mockProducts.reduce((sum, p) => sum + p.cost * p.stock, 0);

  return {
    totalRevenue: activeSales.reduce((sum, s) => sum + s.totalPrice, 0),
    totalOrders: activeSales.length,
    categoryRevenue,
    inventoryValue,
    inventoryCost,
    potentialProfit: inventoryValue - inventoryCost,
  };
}
