export type Role = 'Admin' | 'Staff';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'Active' | 'Inactive';
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  category: string;
}

export interface Product {
  id: string;
  name: string;
  barcode: string;
  category: string;
  supplierId: string;
  price: number;
  unit: string;
  stockLevel: number;
  reorderPoint: number;
}

export interface InventoryLog {
  id: string;
  productId: string;
  type: 'Restock' | 'Adjustment' | 'Sale';
  quantity: number;
  timestamp: string;
  userId: string;
  note?: string;
}