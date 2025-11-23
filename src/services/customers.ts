import { Contact } from '../types';
import { customersDB, generateId } from './localStorage';

export const getCustomers = async (limit = 10, page = 1): Promise<{ customers: Contact[], total: number }> => {
  const allCustomers = customersDB.getAll();
  const startIndex = (page - 1) * limit;
  const paginatedCustomers = allCustomers.slice(startIndex, startIndex + limit);

  return {
    customers: paginatedCustomers,
    total: allCustomers.length
  };
};

export const getCustomerById = async (id: string): Promise<Contact | null> => {
  return customersDB.getById(id);
};

export const createCustomer = async (customer: Partial<Contact>): Promise<Contact> => {
  const newCustomer: Contact = {
    id: generateId('cust'),
    firstName: customer.firstName || '',
    lastName: customer.lastName || '',
    email: customer.email || '',
    phone: customer.phone || '',
    company: customer.company || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  return customersDB.create(newCustomer);
};

export const updateCustomer = async (id: string, updates: Partial<Contact>): Promise<Contact | null> => {
  const updatedData = {
    ...updates,
    updatedAt: new Date().toISOString()
  };

  return customersDB.update(id, updatedData);
};

export const deleteCustomer = async (id: string): Promise<boolean> => {
  return customersDB.delete(id);
};

export const searchCustomers = async (query: string): Promise<Contact[]> => {
  const lowerQuery = query.toLowerCase();

  return customersDB.search(customer =>
    customer.firstName.toLowerCase().includes(lowerQuery) ||
    customer.lastName.toLowerCase().includes(lowerQuery) ||
    customer.email.toLowerCase().includes(lowerQuery) ||
    customer.phone.includes(query) ||
    customer.company.toLowerCase().includes(lowerQuery)
  );
};
