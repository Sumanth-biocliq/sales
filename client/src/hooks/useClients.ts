/**
 * Custom hook for fetching clients data
 * Design: Clinical Clarity - consistent SWR pattern with error/loading states
 */

import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";

export interface Client {
  id: string;
  centerName: string;
  city: string;
  products: "urologiq" | "corsight" | "both";
  onboardedDate: string;
  subscription: {
    planName: string;
    expiryDate: string;
    daysRemaining: number;
  };
  caseLimit: number;
  usedThisMonth: number;
  lastActive: string;
  status: "active" | "inactive";
}

export function useClients() {
  const { data, error, isLoading, mutate } = useSWR<Client[]>(
    "/api/clients",
    fetcher,
    {
      refreshInterval: 60000, // Refresh every 60 seconds
      revalidateOnFocus: false,
    }
  );

  return {
    clients: data || [],
    isLoading,
    error,
    mutate,
  };
}

export function useClient(id: string) {
  const { data, error, isLoading, mutate } = useSWR<Client>(
    id ? `/api/clients/${id}` : null,
    fetcher,
    {
      refreshInterval: 30000, // Refresh every 30 seconds
    }
  );

  return {
    client: data,
    isLoading,
    error,
    mutate,
  };
}
