/**
 * Custom hook for fetching and updating settings
 * Design: Clinical Clarity - consistent SWR pattern
 */

import useSWR from "swr";
import { fetcher } from "@/lib/fetcher";

export interface Settings {
  expiryWarningDays: number;
  lowActivityThreshold: number;
  caseLimitWarningPercent: number;
}

export function useSettings() {
  const { data, error, isLoading, mutate } = useSWR<Settings>(
    "/api/settings",
    fetcher,
    {
      revalidateOnFocus: false,
    }
  );

  return {
    settings: data || {
      expiryWarningDays: 30,
      lowActivityThreshold: 5,
      caseLimitWarningPercent: 80,
    },
    isLoading,
    error,
    mutate,
  };
}
