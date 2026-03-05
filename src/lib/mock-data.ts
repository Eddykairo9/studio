import { Product, Supplier, User, InventoryLog } from '@/types/inventory';

export const mockUsers: User[] = [
  { id: '1', name: 'John Admin', email: 'john@invtpro.com', role: 'Admin', status: 'Active' },
  { id: '2', name: 'Sarah Staff', email: 'sarah@invtpro.com', role: 'Staff', status: 'Active' },
  { id: '3', name: 'Mike Manager', email: 'mike@invtpro.com', role: 'Admin', status: 'Inactive' },
];

export const mockSuppliers: Supplier[] = [
  { id: 's1', name: 'FastFix Hardware', contactPerson: 'Kevin Bolt', email: 'contact@fastfix.com', phone: '+1-555-0101', category: 'Tools' },
  { id: 's2', name: 'Global Lumbar Co.', contactPerson: 'Aris Tree', email: 'sales@globallumbar.com', phone: '+1-555-0102', category: 'Materials' },
  { id: 's3', name: 'PowerMax Electric', contactPerson: 'Electra Watts', email: 'info@powermax.com', phone: '+1-555-0103', category: 'Electrical' },
];

export const mockProducts: Product[] = [
  { id: 'p1', name: 'Hammer Drill 2000', barcode: '8801234567', category: 'Tools', supplierId: 's1', price: 129.99, unit: 'pcs', stockLevel: 15, reorderPoint: 5 },
  { id: 'p2', name: 'Standard Pine 2x4', barcode: '8801234568', category: 'Materials', supplierId: 's2', price: 4.50, unit: 'm', stockLevel: 250, reorderPoint: 50 },
  { id: 'p3', name: 'LED Work Light', barcode: '8801234569', category: 'Electrical', supplierId: 's3', price: 35.00, unit: 'pcs', stockLevel: 8, reorderPoint: 10 },
  { id: 'p4', name: 'Heavy Duty Screws (50pk)', barcode: '8801234570', category: 'Tools', supplierId: 's1', price: 12.00, unit: 'box', stockLevel: 45, reorderPoint: 20 },
  { id: 'p5', name: 'Premium Wood Glue', barcode: '8801234571', category: 'Materials', supplierId: 's2', price: 8.99, unit: 'bottle', stockLevel: 3, reorderPoint: 15 },
];

export const mockInventoryLogs: InventoryLog[] = [
  { id: 'l1', productId: 'p1', type: 'Restock', quantity: 10, timestamp: '2024-03-01T10:00:00Z', userId: '1', note: 'Initial stock' },
  { id: 'l2', productId: 'p3', type: 'Adjustment', quantity: -2, timestamp: '2024-03-02T14:30:00Z', userId: '2', note: 'Damaged during display' },
];

export const mockSalesHistory = [
  { date: '2024-03-01', quantitySold: 5 },
  { date: '2024-03-02', quantitySold: 8 },
  { date: '2024-03-03', quantitySold: 3 },
  { date: '2024-03-04', quantitySold: 12 },
  { date: '2024-03-05', quantitySold: 7 },
  { date: '2024-03-06', quantitySold: 10 },
  { date: '2024-03-07', quantitySold: 6 },
];