// src/hooks/useShipments.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as shipEngineService from '../services/shipengine';
import { Shipment } from '../types';

export const useShipments = (page = 1, pageSize = 20) => {
  return useQuery({
    queryKey: ['shipments', page, pageSize],
    queryFn: () => shipEngineService.getShipments(page, pageSize),
    placeholderData: (previousData) => previousData,
    staleTime: 1 * 60 * 1000, // 1 minute
  });
};

export const useShipmentTracking = (shipmentId: string) => {
  return useQuery({
    queryKey: ['shipment-tracking', shipmentId],
    queryFn: () => shipEngineService.getShipmentTracking(shipmentId),
    enabled: !!shipmentId,
    refetchInterval: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateShipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (shipmentData: Partial<Shipment>) => shipEngineService.createShipment(shipmentData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
    },
  });
};

export const useUpdateShipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Shipment> }) =>
      shipEngineService.updateShipment(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
    },
  });
};

export const useDeleteShipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => shipEngineService.deleteShipment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shipments'] });
    },
  });
};

export const useSearchShipments = (query: string) => {
  return useQuery({
    queryKey: ['shipments-search', query],
    queryFn: () => shipEngineService.searchShipments(query),
    enabled: query.length > 0,
  });
};
