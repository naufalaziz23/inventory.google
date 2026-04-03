'use client';

import { useEffect, useState } from 'react';
import DataTable from '@/components/DataTable';
import Modal from '@/components/Modal';
import { StockBadge } from '@/components/StatusBadge';
import { getProducts, addProduct, updateProduct, deleteProduct, getCategories } from '@/lib/api';
import { Product, Category } from '@/lib/types';
import { formatCurrency, CATEGORIES, SIZES, COLORS } from '@/lib/utils';

export default function Inventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Form state
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '', category: '', size: '', color: '', price: 0, cost: 0, stock: 0
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [prods, cats] = await Promise.all([
        getProducts({ category: activeCategory || undefined }),
        getCategories() // Although we have constants, useful if connected to backend strictly
      ]);
      setProducts(prods);
      setCategories(cats);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [activeCategory]);

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({ ...product });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '', category: CATEGORIES[0], size: SIZES[0], color: COLORS[0], price: 0, cost: 0, stock: 0
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await updateProduct({ ...formData, id: editingProduct.id });
      } else {
        await addProduct(formData);
      }
      setIsModalOpen(false);
      loadData();
    } catch (error) {
      alert('Error saving product');
    }
  };

  const handleDelete = async () => {
    if (!editingProduct) return;
    try {
      await deleteProduct(editingProduct.id);
      setIsDeleteModalOpen(false);
      loadData();
    } catch (error) {
      alert('Error deleting product');
    }
  };

  const tableColumns = [
    { key: 'sku' as keyof Product, header: 'SKU' },
    { key: 'name' as keyof Product, header: 'Product Name' },
    { key: 'category' as keyof Product, header: 'Category' },
    { 
      key: 'stock' as keyof Product, 
      header: 'Stock',
      render: (val: any) => <StockBadge stock={val as number} />
    },
    { 
      key: 'price' as keyof Product, 
      header: 'Price',
      render: (val: any) => formatCurrency(val as number)
    },
    {
      key: 'actions' as any,
      header: 'Actions',
      render: (_: any, item: Product) => (
        <div className="flex gap-sm">
          <button className="btn-ghost" onClick={() => handleOpenModal(item)}>✏️ Edit</button>
          <button 
            className="btn-ghost text-danger" 
            onClick={() => { setEditingProduct(item); setIsDeleteModalOpen(true); }}
          >
            🗑️
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="animate-fadeIn">
      <div className="page-header-row mb-lg">
        <div className="page-header mb-0">
          <h1>Inventory Management</h1>
          <p>Manage your product catalog, sizes, and stock levels.</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpenModal()}>
          + Add Product
        </button>
      </div>

      <div className="filter-chips mb-lg">
        <button 
          className={`chip ${!activeCategory ? 'active' : ''}`}
          onClick={() => setActiveCategory('')}
        >
          All Items
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`chip ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-lg text-muted">Loading inventory...</div>
      ) : (
        <DataTable
          data={products}
          columns={tableColumns}
          keyExtractor={(p) => p.id}
          searchPlaceholder="Search by name or SKU..."
          searchableKeys={['name', 'sku']}
        />
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Edit Product' : 'Add New Product'}
        mode="panel"
      >
        <form onSubmit={handleSave} className="modal-body">
          <div className="form-group">
            <label className="form-label">Product Name</label>
            <input 
              type="text" 
              className="form-input" 
              required 
              value={formData.name || ''}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select 
                className="form-select"
                value={formData.category || CATEGORIES[0]}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">SKU (Auto-generated if empty)</label>
              <input 
                type="text" 
                className="form-input" 
                value={formData.sku || ''}
                readOnly={!!editingProduct}
                onChange={(e) => setFormData({...formData, sku: e.target.value})}
                placeholder="Leave blank for auto"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Size</label>
              <select 
                className="form-select"
                value={formData.size || SIZES[0]}
                onChange={(e) => setFormData({...formData, size: e.target.value})}
              >
                {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Color</label>
              <select 
                className="form-select"
                value={formData.color || COLORS[0]}
                onChange={(e) => setFormData({...formData, color: e.target.value})}
              >
                {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Sale Price (IDR)</label>
              <input 
                type="number" 
                className="form-input" 
                min="0" required
                value={formData.price || 0}
                onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Cost Price (IDR)</label>
              <input 
                type="number" 
                className="form-input" 
                min="0" required
                value={formData.cost || 0}
                onChange={(e) => setFormData({...formData, cost: Number(e.target.value)})}
              />
            </div>
          </div>

          <div className="form-group mb-lg">
            <label className="form-label">Initial Stock Quantity</label>
            <input 
              type="number" 
              className="form-input" 
              min="0" required
              value={formData.stock || 0}
              onChange={(e) => setFormData({...formData, stock: Number(e.target.value)})}
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save Product</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Product"
      >
        <div className="modal-body">
          <p>Are you sure you want to delete <strong>{editingProduct?.name}</strong>?</p>
          <p className="text-muted mt-sm" style={{ fontSize: '0.85rem' }}>This action cannot be undone and will not affect historical sales data.</p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={() => setIsDeleteModalOpen(false)}>Cancel</button>
          <button className="btn btn-danger" onClick={handleDelete}>Yes, Delete</button>
        </div>
      </Modal>
    </div>
  );
}
