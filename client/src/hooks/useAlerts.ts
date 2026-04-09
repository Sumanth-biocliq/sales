/**
 * Custom hook for fetching alerts data
 * Design: Clinical Clarity - consistent SWR pattern
 */

import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";

export interface Alert {
  id: string;
  severity: "critical" | "warning";
  type: string;
  client: { id: string; name: string };
  product: "urologiq" | "corsight" | "both";
  message: string;
  timestamp: string;
  since: string;
}

export interface AlertCount {
  total: number;
  critical: number;
  warning: number;
}

export function useAlerts() {
  const { data, error, isLoading, mutate } = useSWR<Alert[]>(
    "/api/alerts",
    fetcher,
    {
      refreshInterval: 30000, // Refresh every 30 seconds
    }
  );

  return {
    alerts: data || [],
    isLoading,
    error,
    mutate,
  };
}

export function useAlertCount() {
  const { data, error, isLoading } = useSWR<AlertCount>(
    "/api/alerts/count",
    fetcher,
    {
      refreshInterval: 60000, // Refresh every 60 seconds
    }
  );

  return {
    count: data?.total || 0,
    critical: data?.critical || 0,
    warning: data?.warning || 0,
    isLoading,
    error,
  };
}
