import { Lead } from '../types';
import { leadsDB, generateId } from './localStorage';

// Get leads with pagination
export const getLeads = async (limit = 10, page = 1): Promise<{ leads: Lead[], total: number }> => {
  // Use local storage
  const allLeads = leadsDB.getAll();
  const startIndex = (page - 1) * limit;
  const paginatedLeads = allLeads.slice(startIndex, startIndex + limit);

  return {
    leads: paginatedLeads,
    total: allLeads.length
  };
};

// Create a new lead
export const createLead = async (lead: Partial<Lead>): Promise<Lead> => {
  const newLead: Lead = {
    id: generateId('lead'),
    firstName: lead.firstName || '',
    lastName: lead.lastName || '',
    email: lead.email || '',
    phone: lead.phone || '',
    status: lead.status || 'new',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  return leadsDB.create(newLead);
};

// Update a lead
export const updateLead = async (id: string, updates: Partial<Lead>): Promise<Lead | null> => {
  const updatedData = {
    ...updates,
    updatedAt: new Date().toISOString()
  };

  return leadsDB.update(id, updatedData);
};

// Delete a lead
export const deleteLead = async (id: string): Promise<boolean> => {
  return leadsDB.delete(id);
};

// Search leads
export const searchLeads = async (query: string): Promise<Lead[]> => {
  const lowerQuery = query.toLowerCase();

  return leadsDB.search(lead =>
    lead.firstName.toLowerCase().includes(lowerQuery) ||
    lead.lastName.toLowerCase().includes(lowerQuery) ||
    lead.email.toLowerCase().includes(lowerQuery) ||
    lead.phone.includes(query) ||
    lead.status.toLowerCase().includes(lowerQuery)
  );
};
