import { Shipment, TrackingStatus } from '../types';
import { shipmentsDB, generateId } from './localStorage';

// Mock tracking history generator
const generateTrackingHistory = (shipment: Shipment): TrackingStatus[] => {
  const history: TrackingStatus[] = [];

  if (shipment.status === 'delivered') {
    history.push(
      {
        status: 'Order Processed',
        location: shipment.origin,
        timestamp: new Date(shipment.createdAt),
        description: 'Your order has been processed and is ready for shipment.'
      },
      {
        status: 'Picked Up',
        location: shipment.origin,
        timestamp: new Date(shipment.createdAt.getTime() + 24 * 60 * 60 * 1000),
        description: `Package picked up by ${shipment.carrier} courier.`
      },
      {
        status: 'In Transit',
        location: 'Transit Hub',
        timestamp: new Date(shipment.createdAt.getTime() + 48 * 60 * 60 * 1000),
        description: 'Package is in transit to the destination.'
      },
      {
        status: 'Out for Delivery',
        location: shipment.destination,
        timestamp: new Date((shipment.expectedDelivery?.getTime() ?? Date.now()) - 12 * 60 * 60 * 1000),
        description: 'Package is out for delivery.'
      },
      {
        status: 'Delivered',
        location: shipment.destination,
        timestamp: new Date(shipment.expectedDelivery?.getTime() ?? Date.now()),
        description: 'Package has been delivered successfully.'
      }
    );
  } else if (shipment.status === 'delayed') {
    history.push(
      {
        status: 'Order Processed',
        location: shipment.origin,
        timestamp: new Date(shipment.createdAt),
        description: 'Your order has been processed and is ready for shipment.'
      },
      {
        status: 'Picked Up',
        location: shipment.origin,
        timestamp: new Date(shipment.createdAt.getTime() + 24 * 60 * 60 * 1000),
        description: `Package picked up by ${shipment.carrier} courier.`
      },
      {
        status: 'In Transit',
        location: 'Transit Hub',
        timestamp: new Date(shipment.createdAt.getTime() + 48 * 60 * 60 * 1000),
        description: 'Package is in transit to the destination.'
      },
      {
        status: 'Delayed',
        location: 'Transit Hub',
        timestamp: new Date(shipment.createdAt.getTime() + 72 * 60 * 60 * 1000),
        description: 'Shipment delayed due to processing requirements.'
      }
    );
  } else if (shipment.status === 'in_transit') {
    history.push(
      {
        status: 'Order Processed',
        location: shipment.origin,
        timestamp: new Date(shipment.createdAt),
        description: 'Your order has been processed and is ready for shipment.'
      },
      {
        status: 'Picked Up',
        location: shipment.origin,
        timestamp: new Date(shipment.createdAt.getTime() + 24 * 60 * 60 * 1000),
        description: `Package picked up by ${shipment.carrier} courier.`
      },
      {
        status: 'In Transit',
        location: 'Transit Hub',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        description: 'Package is in transit to the destination.'
      }
    );
  } else if (shipment.status === 'processing') {
    history.push({
      status: 'Order Processed',
      location: shipment.origin,
      timestamp: new Date(shipment.createdAt),
      description: 'Your order has been processed and is ready for shipment.'
    });
  }

  return history;
};

export const getShipments = async (page = 1, pageSize = 20): Promise<{ shipments: Shipment[], total: number }> => {
  const allShipments = shipmentsDB.getAll();
  const startIndex = (page - 1) * pageSize;
  const paginatedShipments = allShipments.slice(startIndex, startIndex + pageSize);

  return {
    shipments: paginatedShipments,
    total: allShipments.length
  };
};

export const getShipmentTracking = async (shipmentId: string): Promise<TrackingStatus[]> => {
  const shipment = shipmentsDB.getById(shipmentId);

  if (!shipment) return [];

  return generateTrackingHistory(shipment);
};

export const createShipment = async (shipment: Partial<Shipment>): Promise<Shipment> => {
  const newShipment: Shipment = {
    id: generateId('shipment'),
    customerName: shipment.customerName || '',
    customerEmail: shipment.customerEmail || '',
    origin: shipment.origin || '',
    destination: shipment.destination || '',
    status: shipment.status || 'processing',
    carrier: shipment.carrier || '',
    trackingNumber: shipment.trackingNumber || `TRK${Date.now()}`,
    createdAt: new Date(),
    expectedDelivery: shipment.expectedDelivery
  };

  return shipmentsDB.create(newShipment);
};

export const updateShipment = async (id: string, updates: Partial<Shipment>): Promise<Shipment | null> => {
  return shipmentsDB.update(id, updates);
};

export const deleteShipment = async (id: string): Promise<boolean> => {
  return shipmentsDB.delete(id);
};

export const searchShipments = async (query: string): Promise<Shipment[]> => {
  const lowerQuery = query.toLowerCase();

  return shipmentsDB.search(shipment =>
    shipment.customerName.toLowerCase().includes(lowerQuery) ||
    shipment.customerEmail.toLowerCase().includes(lowerQuery) ||
    shipment.trackingNumber.toLowerCase().includes(lowerQuery) ||
    shipment.origin.toLowerCase().includes(lowerQuery) ||
    shipment.destination.toLowerCase().includes(lowerQuery)
  );
};
