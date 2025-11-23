// src/components/metrics/MetricsGrid.tsx
import React from 'react';
import MetricsCard from './MetricsCard';
import { Users, Package, CreditCard, TrendingUp } from 'lucide-react';
import { useMetrics } from '../../hooks/useMetrics';

const MetricsGrid: React.FC = () => {
  const metrics = useMetrics();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      <MetricsCard
        title="Active Leads"
        value={metrics.activeLeads.toString()}
        change={12}
        icon={<Users size={24} />}
      />
      <MetricsCard
        title="Active Shipments"
        value={metrics.activeShipments.toString()}
        change={-5}
        icon={<Package size={24} />}
      />
      <MetricsCard
        title="Monthly Revenue"
        value={metrics.monthlyRevenue}
        change={8}
        icon={<CreditCard size={24} />}
      />
      <MetricsCard
        title="Conversion Rate"
        value={metrics.conversionRate}
        change={3}
        icon={<TrendingUp size={24} />}
      />
    </div>
  );
};

export default MetricsGrid;
