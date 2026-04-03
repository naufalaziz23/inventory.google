/**
 * Inventory & Sales Management System — Google Apps Script Backend
 * Deploy as Web App: Execute as Me, Access: Anyone
 * 
 * Google Sheet Tabs Required:
 *   - Products: id, sku, name, category, size, color, price, cost, stock, imageUrl, status, createdAt, updatedAt
 *   - Sales: id, productId, productName, quantity, unitPrice, totalPrice, customerName, customerEmail, status, notes, createdAt
 *   - Categories: id, name, description
 *   - Customers: id, name, email, phone, address, totalOrders, createdAt
 */

// ========== CORS & Routing ==========

function doGet(e) {
  const action = e.parameter.action || 'ping';
  let result;

  try {
    switch (action) {
      case 'ping':
        result = { success: true, message: 'API is running' };
        break;
      case 'getProducts':
        result = getProducts(e.parameter);
        break;
      case 'getProduct':
        result = getProduct(e.parameter.id);
        break;
      case 'getSales':
        result = getSales(e.parameter);
        break;
      case 'getCategories':
        result = getCategories();
        break;
      case 'getCustomers':
        result = getCustomers();
        break;
      case 'getDashboard':
        result = getDashboardStats();
        break;
      case 'getReports':
        result = getReports(e.parameter);
        break;
      default:
        result = { success: false, error: 'Unknown action: ' + action };
    }
  } catch (err) {
    result = { success: false, error: err.message };
  }

  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  const action = body.action || '';
  let result;

  try {
    switch (action) {
      case 'addProduct':
        result = addProduct(body.data);
        break;
      case 'updateProduct':
        result = updateProduct(body.data);
        break;
      case 'deleteProduct':
        result = deleteProduct(body.data.id);
        break;
      case 'addSale':
        result = addSale(body.data);
        break;
      case 'updateSaleStatus':
        result = updateSaleStatus(body.data.id, body.data.status);
        break;
      case 'addCategory':
        result = addCategory(body.data);
        break;
      case 'addCustomer':
        result = addCustomer(body.data);
        break;
      default:
        result = { success: false, error: 'Unknown action: ' + action };
    }
  } catch (err) {
    result = { success: false, error: err.message };
  }

  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

// ========== Helpers ==========

function getSheet(name) {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
}

function sheetToObjects(sheet) {
  const data = sheet.getDataRange().getValues();
  if (data.length < 2) return [];
  const headers = data[0];
  return data.slice(1).map(row => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = row[i]; });
    return obj;
  });
}

function generateId() {
  return Utilities.getUuid().split('-')[0];
}

function generateSKU(category) {
  const prefix = (category || 'PRD').substring(0, 3).toUpperCase();
  const num = Math.floor(Math.random() * 9000) + 1000;
  return prefix + '-' + num;
}

// ========== Products ==========

function getProducts(params) {
  const sheet = getSheet('Products');
  let products = sheetToObjects(sheet);

  if (params && params.category) {
    products = products.filter(p => p.category === params.category);
  }
  if (params && params.search) {
    const q = params.search.toLowerCase();
    products = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
    );
  }

  return { success: true, data: products };
}

function getProduct(id) {
  const sheet = getSheet('Products');
  const products = sheetToObjects(sheet);
  const product = products.find(p => p.id === id);
  return product
    ? { success: true, data: product }
    : { success: false, error: 'Product not found' };
}

function addProduct(data) {
  const sheet = getSheet('Products');
  const id = generateId();
  const sku = data.sku || generateSKU(data.category);
  const now = new Date().toISOString();

  sheet.appendRow([
    id, sku, data.name, data.category, data.size || '',
    data.color || '', data.price, data.cost || 0,
    data.stock || 0, data.imageUrl || '', data.status || 'active',
    now, now
  ]);

  return { success: true, data: { id, sku } };
}

function updateProduct(data) {
  const sheet = getSheet('Products');
  const allData = sheet.getDataRange().getValues();
  const headers = allData[0];
  const idCol = headers.indexOf('id');

  for (let i = 1; i < allData.length; i++) {
    if (allData[i][idCol] === data.id) {
      headers.forEach((h, j) => {
        if (h !== 'id' && h !== 'createdAt' && data[h] !== undefined) {
          sheet.getRange(i + 1, j + 1).setValue(data[h]);
        }
      });
      sheet.getRange(i + 1, headers.indexOf('updatedAt') + 1).setValue(new Date().toISOString());
      return { success: true };
    }
  }
  return { success: false, error: 'Product not found' };
}

function deleteProduct(id) {
  const sheet = getSheet('Products');
  const allData = sheet.getDataRange().getValues();
  const idCol = allData[0].indexOf('id');

  for (let i = 1; i < allData.length; i++) {
    if (allData[i][idCol] === id) {
      sheet.deleteRow(i + 1);
      return { success: true };
    }
  }
  return { success: false, error: 'Product not found' };
}

// ========== Sales ==========

function getSales(params) {
  const sheet = getSheet('Sales');
  let sales = sheetToObjects(sheet);

  if (params && params.startDate) {
    sales = sales.filter(s => new Date(s.createdAt) >= new Date(params.startDate));
  }
  if (params && params.endDate) {
    sales = sales.filter(s => new Date(s.createdAt) <= new Date(params.endDate));
  }

  return { success: true, data: sales };
}

function addSale(data) {
  const sheet = getSheet('Sales');
  const productSheet = getSheet('Products');
  const id = generateId();
  const now = new Date().toISOString();

  // Deduct stock
  const allProducts = productSheet.getDataRange().getValues();
  const headers = allProducts[0];
  const pidCol = headers.indexOf('id');
  const stockCol = headers.indexOf('stock');

  for (let i = 1; i < allProducts.length; i++) {
    if (allProducts[i][pidCol] === data.productId) {
      const currentStock = allProducts[i][stockCol];
      if (currentStock < data.quantity) {
        return { success: false, error: 'Insufficient stock' };
      }
      productSheet.getRange(i + 1, stockCol + 1).setValue(currentStock - data.quantity);
      break;
    }
  }

  const totalPrice = data.quantity * data.unitPrice;

  sheet.appendRow([
    id, data.productId, data.productName, data.quantity,
    data.unitPrice, totalPrice, data.customerName || '',
    data.customerEmail || '', data.status || 'confirmed',
    data.notes || '', now
  ]);

  return { success: true, data: { id, totalPrice } };
}

function updateSaleStatus(id, status) {
  const sheet = getSheet('Sales');
  const allData = sheet.getDataRange().getValues();
  const headers = allData[0];
  const idCol = headers.indexOf('id');
  const statusCol = headers.indexOf('status');

  for (let i = 1; i < allData.length; i++) {
    if (allData[i][idCol] === id) {
      sheet.getRange(i + 1, statusCol + 1).setValue(status);
      return { success: true };
    }
  }
  return { success: false, error: 'Sale not found' };
}

// ========== Categories ==========

function getCategories() {
  const sheet = getSheet('Categories');
  return { success: true, data: sheetToObjects(sheet) };
}

function addCategory(data) {
  const sheet = getSheet('Categories');
  const id = generateId();
  sheet.appendRow([id, data.name, data.description || '']);
  return { success: true, data: { id } };
}

// ========== Customers ==========

function getCustomers() {
  const sheet = getSheet('Customers');
  return { success: true, data: sheetToObjects(sheet) };
}

function addCustomer(data) {
  const sheet = getSheet('Customers');
  const id = generateId();
  const now = new Date().toISOString();
  sheet.appendRow([id, data.name, data.email || '', data.phone || '', data.address || '', 0, now]);
  return { success: true, data: { id } };
}

// ========== Dashboard Stats ==========

function getDashboardStats() {
  const products = sheetToObjects(getSheet('Products'));
  const sales = sheetToObjects(getSheet('Sales'));

  const totalProducts = products.length;
  const totalSales = sales.length;
  const revenue = sales.reduce((sum, s) => sum + (Number(s.totalPrice) || 0), 0);
  const lowStockProducts = products.filter(p => Number(p.stock) <= 5);

  // Revenue last 7 days
  const now = new Date();
  const last7Days = [];
  for (let d = 6; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const dateStr = date.toISOString().split('T')[0];
    const daySales = sales.filter(s => s.createdAt && s.createdAt.toString().startsWith(dateStr));
    const dayRevenue = daySales.reduce((sum, s) => sum + (Number(s.totalPrice) || 0), 0);
    last7Days.push({ date: dateStr, revenue: dayRevenue, sales: daySales.length });
  }

  // Top products
  const productSalesMap = {};
  sales.forEach(s => {
    if (!productSalesMap[s.productName]) {
      productSalesMap[s.productName] = { name: s.productName, totalQty: 0, totalRevenue: 0 };
    }
    productSalesMap[s.productName].totalQty += Number(s.quantity) || 0;
    productSalesMap[s.productName].totalRevenue += Number(s.totalPrice) || 0;
  });
  const topProducts = Object.values(productSalesMap).sort((a, b) => b.totalRevenue - a.totalRevenue).slice(0, 5);

  // Recent sales
  const recentSales = sales.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 10);

  return {
    success: true,
    data: {
      totalProducts,
      totalSales,
      revenue,
      lowStockCount: lowStockProducts.length,
      lowStockProducts: lowStockProducts.slice(0, 5),
      revenueChart: last7Days,
      topProducts,
      recentSales
    }
  };
}

// ========== Reports ==========

function getReports(params) {
  const products = sheetToObjects(getSheet('Products'));
  let sales = sheetToObjects(getSheet('Sales'));

  if (params && params.startDate) {
    sales = sales.filter(s => new Date(s.createdAt) >= new Date(params.startDate));
  }
  if (params && params.endDate) {
    sales = sales.filter(s => new Date(s.createdAt) <= new Date(params.endDate));
  }

  // Revenue by category
  const categoryRevenue = {};
  sales.forEach(s => {
    const product = products.find(p => p.id === s.productId);
    const cat = product ? product.category : 'Unknown';
    categoryRevenue[cat] = (categoryRevenue[cat] || 0) + (Number(s.totalPrice) || 0);
  });

  // Inventory valuation
  const inventoryValue = products.reduce((sum, p) => sum + (Number(p.price) * Number(p.stock)), 0);
  const inventoryCost = products.reduce((sum, p) => sum + (Number(p.cost) * Number(p.stock)), 0);

  return {
    success: true,
    data: {
      totalRevenue: sales.reduce((sum, s) => sum + (Number(s.totalPrice) || 0), 0),
      totalOrders: sales.length,
      categoryRevenue,
      inventoryValue,
      inventoryCost,
      potentialProfit: inventoryValue - inventoryCost
    }
  };
}
