-- Fix: Convert contact_messages admin SELECT policy from RESTRICTIVE to PERMISSIVE
-- RESTRICTIVE policies AND together, which means this policy correctly blocks all non-admins
-- However, to be explicit and ensure proper functioning, we'll recreate it as PERMISSIVE
-- Since there's only ONE SELECT policy (admin-only), this ensures only admins can read

DROP POLICY IF EXISTS "Admins can view all contact messages" ON public.contact_messages;

-- Create PERMISSIVE admin SELECT policy - only admins can read contact messages
CREATE POLICY "Admins can view all contact messages"
ON public.contact_messages FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));