-- Add explicit policy to deny anonymous access to profiles table
-- This prevents unauthenticated users from accessing any profile data

CREATE POLICY "Deny anonymous access to profiles"
ON public.profiles
FOR ALL
TO anon
USING (false)
WITH CHECK (false);