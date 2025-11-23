// src/hooks/useMetrics.ts
import { useMemo } from 'react';
import { leadsDB, shipmentsDB, customersDB } from '../services/localStorage';

export const useMetrics = () => {
  const metrics = useMemo(() => {
    const leads = leadsDB.getAll();
    const shipments = shipmentsDB.getAll();
    const customers = customersDB.getAll();

    // Calculate active leads (new, contacted, qualified)
    const activeLeads = leads.filter(lead =>
      ['new', 'contacted', 'qualified'].includes(lead.status)
    ).length;

    // Calculate active shipments (processing, in_transit)
    const activeShipments = shipments.filter(shipment =>
      ['processing', 'in_transit'].includes(shipment.status)
    ).length;

    // Calculate conversion rate
    const qualifiedLeads = leads.filter(lead => lead.status === 'qualified').length;
    const conversionRate = leads.length > 0
      ? ((qualifiedLeads / leads.length) * 100).toFixed(1)
      : '0.0';

    // Calculate monthly revenue (mock calculation based on shipments)
    const deliveredShipments = shipments.filter(s => s.status === 'delivered').length;
    const monthlyRevenue = deliveredShipments * 3500; // Average $3500 per shipment

    return {
      activeLeads,
      activeShipments,
      totalCustomers: customers.length,
      conversionRate: `${conversionRate}%`,
      monthlyRevenue: `$${monthlyRevenue.toLocaleString()}`,
      totalLeads: leads.length,
      totalShipments: shipments.length,
    };
  }, []);

  return metrics;
};
