// src/services/localStorage.ts
// Comprehensive Local Storage Database Layer

import { Lead, Shipment, Contact, Notification } from '../types';

// Storage keys
const STORAGE_KEYS = {
  LEADS: 'logicrm_leads',
  SHIPMENTS: 'logicrm_shipments',
  CUSTOMERS: 'logicrm_customers',
  NOTIFICATIONS: 'logicrm_notifications',
  SETTINGS: 'logicrm_settings',
  INITIALIZED: 'logicrm_initialized'
};

// Initial seed data
const SEED_LEADS: Lead[] = [
  {
    id: 'lead-1',
    firstName: 'James',
    lastName: 'Wilson',
    email: 'james.wilson@techinnovate.com',
    phone: '+1-202-555-0134',
    status: 'new',
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 86400000).toISOString()
  },
  {
    id: 'lead-2',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sjohnson@globallogistics.net',
    phone: '+1-310-555-8976',
    status: 'contacted',
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 86400000).toISOString()
  },
  {
    id: 'lead-3',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@pacificfreight.com',
    phone: '+1-415-555-3421',
    status: 'qualified',
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 8 * 86400000).toISOString()
  },
  {
    id: 'lead-4',
    firstName: 'Emily',
    lastName: 'Roberts',
    email: 'eroberts@fastdistribution.co',
    phone: '+1-512-555-7654',
    status: 'new',
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 86400000).toISOString()
  },
  {
    id: 'lead-5',
    firstName: 'David',
    lastName: 'Nguyen',
    email: 'dnguyen@expresscargo.org',
    phone: '+1-213-555-9045',
    status: 'contacted',
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 86400000).toISOString()
  }
];

const SEED_SHIPMENTS: Shipment[] = [
  {
    id: 'shipment-1',
    customerName: 'John Peterson (Acme Corporation)',
    customerEmail: 'john.peterson@acmecorp.com',
    origin: 'San Francisco, CA',
    destination: 'Boston, MA',
    status: 'in_transit',
    carrier: 'FedEx',
    trackingNumber: 'FDX029384561',
    createdAt: new Date(Date.now() - 3 * 86400000),
    expectedDelivery: new Date(Date.now() + 2 * 86400000)
  },
  {
    id: 'shipment-2',
    customerName: 'Maria Rodriguez (Globex Industries)',
    customerEmail: 'maria.rodriguez@globexinc.com',
    origin: 'New York, NY',
    destination: 'Chicago, IL',
    status: 'delivered',
    carrier: 'UPS',
    trackingNumber: 'UPS6748921307',
    createdAt: new Date(Date.now() - 8 * 86400000),
    expectedDelivery: new Date(Date.now() - 1 * 86400000)
  },
  {
    id: 'shipment-3',
    customerName: 'Alexander Wong (Umbrella Corporation)',
    customerEmail: 'alexander.wong@umbrellacorp.com',
    origin: 'Vancouver, BC',
    destination: 'Toronto, ON',
    status: 'processing',
    carrier: 'USPS',
    trackingNumber: 'USPS8267391054',
    createdAt: new Date(Date.now() - 1 * 86400000),
    expectedDelivery: new Date(Date.now() + 5 * 86400000)
  }
];

const SEED_CUSTOMERS: Contact[] = [
  {
    id: 'cust-1',
    firstName: 'John',
    lastName: 'Peterson',
    email: 'john.peterson@acmecorp.com',
    phone: '+1-415-555-1234',
    company: 'Acme Corporation',
    createdAt: new Date(Date.now() - 365 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 30 * 86400000).toISOString()
  },
  {
    id: 'cust-2',
    firstName: 'Maria',
    lastName: 'Rodriguez',
    email: 'maria.rodriguez@globexinc.com',
    phone: '+1-212-555-5678',
    company: 'Globex Industries',
    createdAt: new Date(Date.now() - 300 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 15 * 86400000).toISOString()
  },
  {
    id: 'cust-3',
    firstName: 'Alexander',
    lastName: 'Wong',
    email: 'alexander.wong@umbrellacorp.com',
    phone: '+1-604-555-9012',
    company: 'Umbrella Corporation',
    createdAt: new Date(Date.now() - 250 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 86400000).toISOString()
  }
];

// Initialize database with seed data
export const initializeDatabase = (): void => {
  const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);

  if (!initialized) {
    localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(SEED_LEADS));
    localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(SEED_SHIPMENTS));
    localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(SEED_CUSTOMERS));
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  }
};

// Generic CRUD operations
class LocalStorageDB<T extends { id: string }> {
  constructor(private key: string) {}

  getAll(): T[] {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : [];
  }

  getById(id: string): T | null {
    const items = this.getAll();
    return items.find(item => item.id === id) || null;
  }

  create(item: T): T {
    const items = this.getAll();
    items.unshift(item);
    localStorage.setItem(this.key, JSON.stringify(items));
    return item;
  }

  update(id: string, updates: Partial<T>): T | null {
    const items = this.getAll();
    const index = items.findIndex(item => item.id === id);

    if (index === -1) return null;

    items[index] = { ...items[index], ...updates };
    localStorage.setItem(this.key, JSON.stringify(items));
    return items[index];
  }

  delete(id: string): boolean {
    const items = this.getAll();
    const filtered = items.filter(item => item.id !== id);

    if (filtered.length === items.length) return false;

    localStorage.setItem(this.key, JSON.stringify(filtered));
    return true;
  }

  search(predicate: (item: T) => boolean): T[] {
    return this.getAll().filter(predicate);
  }

  count(): number {
    return this.getAll().length;
  }

  clear(): void {
    localStorage.setItem(this.key, JSON.stringify([]));
  }
}

// Database instances
export const leadsDB = new LocalStorageDB<Lead>(STORAGE_KEYS.LEADS);
export const shipmentsDB = new LocalStorageDB<Shipment>(STORAGE_KEYS.SHIPMENTS);
export const customersDB = new LocalStorageDB<Contact>(STORAGE_KEYS.CUSTOMERS);
export const notificationsDB = new LocalStorageDB<Notification>(STORAGE_KEYS.NOTIFICATIONS);

// Export/Import functionality
export const exportData = (): string => {
  const data = {
    leads: leadsDB.getAll(),
    shipments: shipmentsDB.getAll(),
    customers: customersDB.getAll(),
    notifications: notificationsDB.getAll(),
    exportedAt: new Date().toISOString(),
    version: '1.0'
  };

  return JSON.stringify(data, null, 2);
};

export const importData = (jsonData: string): boolean => {
  try {
    const data = JSON.parse(jsonData);

    if (data.leads) localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(data.leads));
    if (data.shipments) localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(data.shipments));
    if (data.customers) localStorage.setItem(STORAGE_KEYS.CUSTOMERS, JSON.stringify(data.customers));
    if (data.notifications) localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(data.notifications));

    return true;
  } catch (error) {
    console.error('Failed to import data:', error);
    return false;
  }
};

// Clear all data
export const clearAllData = (): void => {
  Object.values(STORAGE_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};

// Generate unique ID
export const generateId = (prefix: string): string => {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
