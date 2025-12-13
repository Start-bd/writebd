import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";

interface QuotaStatus {
  used: number;
  limit: number;
  remaining: number;
  resetsInHours: number;
  loading: boolean;
  error: string | null;
}

export function useQuota() {
  const { session } = useAuth();
  const [quota, setQuota] = useState<QuotaStatus>({
    used: 0,
    limit: 10,
    remaining: 10,
    resetsInHours: 24,
    loading: true,
    error: null,
  });

  const fetchQuota = useCallback(async () => {
    try {
      setQuota((prev) => ({ ...prev, loading: true, error: null }));

      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };

      // Include auth token if available
      if (session?.access_token) {
        headers.Authorization = `Bearer ${session.access_token}`;
      } else {
        headers.Authorization = `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`;
      }

      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-quota-status`,
        { headers }
      );

      const data = await response.json();

      setQuota({
        used: data.used || 0,
        limit: data.limit || 10,
        remaining: data.remaining ?? 10,
        resetsInHours: data.resetsInHours || 24,
        loading: false,
        error: null,
      });
    } catch (error) {
      console.error("Failed to fetch quota:", error);
      setQuota((prev) => ({
        ...prev,
        loading: false,
        error: "Failed to load quota",
      }));
    }
  }, [session?.access_token]);

  useEffect(() => {
    fetchQuota();
  }, [fetchQuota]);

  const refresh = useCallback(() => {
    fetchQuota();
  }, [fetchQuota]);

  return { ...quota, refresh };
}
