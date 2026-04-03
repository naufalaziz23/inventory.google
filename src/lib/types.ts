// Type definitions for the Inventory & Sales Management System

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  size: string;
  color: string;
  price: number;
  cost: number;
  stock: number;
  imageUrl: string;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  customerName: string;
  customerEmail: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  notes: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  totalOrders: number;
  createdAt: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalSales: number;
  revenue: number;
  lowStockCount: number;
  lowStockProducts: Product[];
  revenueChart: { date: string; revenue: number; sales: number }[];
  topProducts: { name: string; totalQty: number; totalRevenue: number }[];
  recentSales: Sale[];
}

export interface ReportData {
  totalRevenue: number;
  totalOrders: number;
  categoryRevenue: Record<string, number>;
  inventoryValue: number;
  inventoryCost: number;
  potentialProfit: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
