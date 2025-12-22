-- Fix 1: Add restrictive policies to prevent users from modifying daily_usage_quotas
-- Users should only be able to read their own quotas, not modify them

CREATE POLICY "Users cannot insert quotas"
ON public.daily_usage_quotas FOR INSERT
TO authenticated
WITH CHECK (false);

CREATE POLICY "Users cannot update quotas"
ON public.daily_usage_quotas FOR UPDATE
TO authenticated
USING (false);

CREATE POLICY "Users cannot delete quotas"
ON public.daily_usage_quotas FOR DELETE
TO authenticated
USING (false);

-- Fix 2: Fix profiles table RLS policies
-- The issue is that all policies are RESTRICTIVE, which means they're AND'd together
-- The "Deny anonymous access" policy with USING (false) blocks ALL access even for authenticated users
-- Solution: Drop the problematic policy and recreate proper PERMISSIVE policies

-- Drop existing RESTRICTIVE policies
DROP POLICY IF EXISTS "Deny anonymous access to profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can delete their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;

-- Create PERMISSIVE policies for authenticated users
CREATE POLICY "Users can view their own profile"
ON public.profiles FOR SELECT
TO authenticated
USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
ON public.profiles FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id);

CREATE POLICY "Users can delete their own profile"
ON public.profiles FOR DELETE
TO authenticated
USING (auth.uid() = id);

-- Add admin access policy
CREATE POLICY "Admins can view all profiles"
ON public.profiles FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));