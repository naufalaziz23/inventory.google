'use client';

import { useEffect, useState } from 'react';
import DataTable from '@/components/DataTable';
import Modal from '@/components/Modal';
import { StatusBadge } from '@/components/StatusBadge';
import { getSales, addSale, updateSaleStatus, getProducts } from '@/lib/api';
import { Sale, Product } from '@/lib/types';
import { formatCurrency, formatDateTime, SALE_STATUSES } from '@/lib/utils';

export default function Sales() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isStatusModalOpen, setIsStatusModalOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [newStatus, setNewStatus] = useState<string>('');

  // New Sale Form
  const [formData, setFormData] = useState<Partial<Sale>>({
    productId: '', productName: '', quantity: 1, unitPrice: 0, customerName: '', customerEmail: '', notes: ''
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [salesData, prodData] = await Promise.all([getSales(), getProducts()]);
      setSales(salesData);
      setProducts(prodData.filter(p => p.stock > 0)); // Only show items in stock
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleProductSelect = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    setFormData({
      ...formData,
      productId: product.id,
      productName: product.name,
      unitPrice: product.price
    });
  };

  const handleSaveSale = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Small validation
      const product = products.find(p => p.id === formData.productId);
      if (product && formData.quantity! > product.stock) {
        alert('Not enough stock available!');
        return;
      }

      await addSale(formData);
      setIsModalOpen(false);
      loadData();
    } catch (error: any) {
      alert(error.message || 'Error recording sale');
    }
  };

  const handleUpdateStatus = async () => {
    if (!selectedSale || !newStatus) return;
    try {
      await updateSaleStatus(selectedSale.id, newStatus);
      setIsStatusModalOpen(false);
      loadData();
    } catch (error) {
      alert('Error updating status');
    }
  };

  const tableColumns = [
    { key: 'id' as keyof Sale, header: 'Order ID', render: (val: any) => <span className="text-muted text-sm">{(val as string).substring(0, 8)}</span> },
    { key: 'productName' as keyof Sale, header: 'Product' },
    { key: 'customerName' as keyof Sale, header: 'Customer' },
    { key: 'createdAt' as keyof Sale, header: 'Date', render: (val: any) => formatDateTime(val as string) },
    { key: 'quantity' as keyof Sale, header: 'Qty' },
    { key: 'totalPrice' as keyof Sale, header: 'Total', render: (val: any) => formatCurrency(val as number) },
    { key: 'status' as keyof Sale, header: 'Status', render: (val: any) => <StatusBadge status={val as string} /> },
    {
      key: 'actions' as any,
      header: 'Actions',
      render: (_: any, item: Sale) => (
        <button 
          className="btn-ghost" 
          onClick={() => { setSelectedSale(item); setNewStatus(item.status); setIsStatusModalOpen(true); }}
        >
          ⚙️ Update Status
        </button>
      )
    }
  ];

  return (
    <div className="animate-fadeIn">
      <div className="page-header-row mb-lg">
        <div className="page-header mb-0">
          <h1>Sales & Orders</h1>
          <p>Track sales, update order fulfillment statuses, and manage customers.</p>
        </div>
        <button className="btn btn-primary" onClick={() => {
          setFormData({ productId: '', quantity: 1, unitPrice: 0, customerName: '' });
          setIsModalOpen(true);
        }}>
          + Record Sale
        </button>
      </div>

      {loading ? (
        <div className="text-center py-lg text-muted">Loading sales data...</div>
      ) : (
        <DataTable
          data={sales}
          columns={tableColumns}
          keyExtractor={(s) => s.id}
          searchPlaceholder="Search by order ID, customer, or product..."
          searchableKeys={['id', 'customerName', 'productName']}
        />
      )}

      {/* Record Sale Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Record New Sale"
        mode="panel"
      >
        <form onSubmit={handleSaveSale} className="modal-body">
          <div className="form-group">
            <label className="form-label">Select Product</label>
            <select 
              className="form-select" 
              required
              value={formData.productId || ''}
              onChange={(e) => handleProductSelect(e.target.value)}
            >
              <option value="" disabled>-- Select a product --</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name} - {formatCurrency(p.price)} (Stock: {p.stock})</option>
              ))}
            </select>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Quantity</label>
              <input 
                type="number" 
                className="form-input" 
                min="1" required
                value={formData.quantity || 1}
                onChange={(e) => setFormData({...formData, quantity: Number(e.target.value)})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Total Price (Calculated)</label>
              <input 
                type="text" 
                className="form-input" 
                disabled
                value={formatCurrency((formData.quantity || 0) * (formData.unitPrice || 0))}
              />
            </div>
          </div>

          <h3 className="text-primary mt-lg mb-sm" style={{ fontSize: '1rem' }}>Customer Details</h3>
          
          <div className="form-group">
            <label className="form-label">Customer Name</label>
            <input 
              type="text" 
              className="form-input" 
              required
              value={formData.customerName || ''}
              onChange={(e) => setFormData({...formData, customerName: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Customer Email</label>
            <input 
              type="email" 
              className="form-input" 
              value={formData.customerEmail || ''}
              onChange={(e) => setFormData({...formData, customerEmail: e.target.value})}
            />
          </div>

          <div className="form-group mb-lg">
            <label className="form-label">Order Notes</label>
            <textarea 
              className="form-input" 
              rows={3}
              value={formData.notes || ''}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              style={{ resize: 'none' }}
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Confirm Sale</button>
          </div>
        </form>
      </Modal>

      {/* Update Status Modal */}
      <Modal
        isOpen={isStatusModalOpen}
        onClose={() => setIsStatusModalOpen(false)}
        title="Update Order Status"
      >
        <div className="modal-body">
          <p className="mb-md">Change status for Order <span className="text-muted">#{selectedSale?.id.substring(0, 8)}</span> ({selectedSale?.productName})</p>
          
          <div className="form-group mb-0">
            <select 
              className="form-select"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
            >
              {SALE_STATUSES.map(s => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => setIsStatusModalOpen(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleUpdateStatus}>Save Changes</button>
        </div>
      </Modal>
    </div>
  );
}
