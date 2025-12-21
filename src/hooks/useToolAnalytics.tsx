import { useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";

// Generate a simple session ID for anonymous tracking
const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem("writebd_session_id");
  if (!sessionId) {
    sessionId = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    sessionStorage.setItem("writebd_session_id", sessionId);
  }
  return sessionId;
};

// Simple hash function for IP privacy
const hashString = (str: string): string => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36);
};

export const useToolAnalytics = () => {
  const { user } = useAuth();

  const trackToolUsage = useCallback(
    async (toolName: string, language: string = "en", tone?: string) => {
      try {
        const sessionId = getSessionId();
        
        // We hash a timestamp-based identifier for privacy since we can't get real IP client-side
        const ipHash = hashString(`${navigator.userAgent}-${new Date().toDateString()}`);

        await supabase.from("tool_analytics").insert({
          tool_name: toolName,
          user_id: user?.id || null,
          session_id: sessionId,
          ip_hash: ipHash,
          language,
          tone,
        });
      } catch (error) {
        // Silently fail - analytics should not break the app
        console.debug("Analytics tracking failed:", error);
      }
    },
    [user]
  );

  return { trackToolUsage };
};

export default useToolAnalytics;
