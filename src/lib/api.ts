// API client — uses Google Apps Script Web App or falls back to mock data
import { Product, Sale, Category, Customer, DashboardStats, ReportData, ApiResponse } from './types';
import { mockProducts, mockSales, mockCategories, mockCustomers, getMockDashboardStats, getMockReportData } from './mockData';
import { generateId, generateSKU } from './utils';

const API_URL = process.env.NEXT_PUBLIC_GAS_API_URL || '';

const isDemoMode = !API_URL;

async function gasGet<T>(action: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(API_URL);
  url.searchParams.set('action', action);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  }
  const res = await fetch(url.toString());
  const json: ApiResponse<T> = await res.json();
  if (!json.success) throw new Error(json.error || 'API error');
  return json.data as T;
}

async function gasPost<T>(action: string, data: Record<string, unknown>): Promise<T> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify({ action, data }),
  });
  const json: ApiResponse<T> = await res.json();
  if (!json.success) throw new Error(json.error || 'API error');
  return json.data as T;
}

// ===== In-memory store for demo mutations =====
let demoProducts = [...mockProducts];
let demoSales = [...mockSales];

// ===== Products =====

export async function getProducts(params?: { category?: string; search?: string }): Promise<Product[]> {
  if (isDemoMode) {
    let products = [...demoProducts];
    if (params?.category) products = products.filter(p => p.category === params.category);
    if (params?.search) {
      const q = params.search.toLowerCase();
      products = products.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }
    return products;
  }
  return gasGet<Product[]>('getProducts', params as Record<string, string>);
}

export async function addProduct(data: Partial<Product>): Promise<{ id: string; sku: string }> {
  if (isDemoMode) {
    const id = generateId();
    const sku = data.sku || generateSKU(data.category || 'PRD');
    const now = new Date().toISOString();
    demoProducts.push({
      id, sku,
      name: data.name || '',
      category: data.category || '',
      size: data.size || '',
      color: data.color || '',
      price: data.price || 0,
      cost: data.cost || 0,
      stock: data.stock || 0,
      imageUrl: data.imageUrl || '',
      status: data.status || 'active',
      createdAt: now,
      updatedAt: now,
    });
    return { id, sku };
  }
  return gasPost<{ id: string; sku: string }>('addProduct', data as Record<string, unknown>);
}

export async function updateProduct(data: Partial<Product> & { id: string }): Promise<void> {
  if (isDemoMode) {
    const idx = demoProducts.findIndex(p => p.id === data.id);
    if (idx >= 0) {
      demoProducts[idx] = { ...demoProducts[idx], ...data, updatedAt: new Date().toISOString() };
    }
    return;
  }
  await gasPost('updateProduct', data as Record<string, unknown>);
}

export async function deleteProduct(id: string): Promise<void> {
  if (isDemoMode) {
    demoProducts = demoProducts.filter(p => p.id !== id);
    return;
  }
  await gasPost('deleteProduct', { id });
}

// ===== Sales =====

export async function getSales(params?: { startDate?: string; endDate?: string }): Promise<Sale[]> {
  if (isDemoMode) {
    let sales = [...demoSales];
    if (params?.startDate) sales = sales.filter(s => new Date(s.createdAt) >= new Date(params.startDate!));
    if (params?.endDate) sales = sales.filter(s => new Date(s.createdAt) <= new Date(params.endDate!));
    return sales.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  return gasGet<Sale[]>('getSales', params as Record<string, string>);
}

export async function addSale(data: Partial<Sale>): Promise<{ id: string; totalPrice: number }> {
  if (isDemoMode) {
    const id = generateId();
    const totalPrice = (data.quantity || 0) * (data.unitPrice || 0);
    const now = new Date().toISOString();

    // Deduct stock
    const pidx = demoProducts.findIndex(p => p.id === data.productId);
    if (pidx >= 0) {
      demoProducts[pidx].stock -= (data.quantity || 0);
    }

    demoSales.push({
      id,
      productId: data.productId || '',
      productName: data.productName || '',
      quantity: data.quantity || 0,
      unitPrice: data.unitPrice || 0,
      totalPrice,
      customerName: data.customerName || '',
      customerEmail: data.customerEmail || '',
      status: data.status || 'confirmed',
      notes: data.notes || '',
      createdAt: now,
    });
    return { id, totalPrice };
  }
  return gasPost<{ id: string; totalPrice: number }>('addSale', data as Record<string, unknown>);
}

export async function updateSaleStatus(id: string, status: string): Promise<void> {
  if (isDemoMode) {
    const idx = demoSales.findIndex(s => s.id === id);
    if (idx >= 0) demoSales[idx].status = status as Sale['status'];
    return;
  }
  await gasPost('updateSaleStatus', { id, status });
}

// ===== Categories =====

export async function getCategories(): Promise<Category[]> {
  if (isDemoMode) return mockCategories;
  return gasGet<Category[]>('getCategories');
}

// ===== Customers =====

export async function getCustomers(): Promise<Customer[]> {
  if (isDemoMode) return mockCustomers;
  return gasGet<Customer[]>('getCustomers');
}

// ===== Dashboard =====

export async function getDashboardStats(): Promise<DashboardStats> {
  if (isDemoMode) return getMockDashboardStats();
  return gasGet<DashboardStats>('getDashboard');
}

// ===== Reports =====

export async function getReportData(params?: { startDate?: string; endDate?: string }): Promise<ReportData> {
  if (isDemoMode) return getMockReportData();
  return gasGet<ReportData>('getReports', params as Record<string, string>);
}
