// src/hooks/useLeads.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as hubspotService from '../services/hubspot';
import { Lead } from '../types';

export const useLeads = (limit = 10, page = 1) => {
  return useQuery({
    queryKey: ['leads', limit, page],
    queryFn: () => hubspotService.getLeads(limit, page),
    placeholderData: (previousData) => previousData,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateLead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (leadData: Partial<Lead>) => hubspotService.createLead(leadData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
};

export const useUpdateLead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<Lead> }) =>
      hubspotService.updateLead(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
};

export const useDeleteLead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => hubspotService.deleteLead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
};

export const useSearchLeads = (query: string) => {
  return useQuery({
    queryKey: ['leads-search', query],
    queryFn: () => hubspotService.searchLeads(query),
    enabled: query.length > 0,
  });
};
