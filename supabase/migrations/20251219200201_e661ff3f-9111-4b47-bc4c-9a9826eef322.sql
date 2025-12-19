-- Fix 1: daily_usage_quotas - Remove overly permissive service role policy
-- The service role key bypasses RLS anyway, so this policy is unnecessary and risky
DROP POLICY IF EXISTS "Service role can manage quotas" ON public.daily_usage_quotas;

-- Add more restrictive policies for quota management (edge functions use service role which bypasses RLS)
-- Users can only view their own quotas (already exists, but let's ensure it's correct)
DROP POLICY IF EXISTS "Users can view own quota" ON public.daily_usage_quotas;
CREATE POLICY "Users can view own quota"
ON public.daily_usage_quotas
FOR SELECT
USING (auth.uid() = user_id);

-- Fix 2: generation_history - Add admin monitoring access
CREATE POLICY "Admins can view all generation history"
ON public.generation_history
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Fix 3: documents - Add admin monitoring access for security audits
CREATE POLICY "Admins can view all documents"
ON public.documents
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Fix 4: exports - Add admin access for security audits
CREATE POLICY "Admins can view all exports"
ON public.exports
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Fix 5: user_roles - Prevent self-role-escalation
-- Drop and recreate the admin policy with additional safeguards
DROP POLICY IF EXISTS "Admins can manage all roles" ON public.user_roles;

-- Admins can view all roles
CREATE POLICY "Admins can view all roles"
ON public.user_roles
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Admins can insert roles for OTHER users only (not themselves)
CREATE POLICY "Admins can insert roles for others"
ON public.user_roles
FOR INSERT
WITH CHECK (
  public.has_role(auth.uid(), 'admin') 
  AND user_id != auth.uid()
);

-- Admins can update roles for OTHER users only
CREATE POLICY "Admins can update roles for others"
ON public.user_roles
FOR UPDATE
USING (
  public.has_role(auth.uid(), 'admin') 
  AND user_id != auth.uid()
);

-- Admins can delete roles for OTHER users only
CREATE POLICY "Admins can delete roles for others"
ON public.user_roles
FOR DELETE
USING (
  public.has_role(auth.uid(), 'admin') 
  AND user_id != auth.uid()
);

-- Create audit logging table for role changes
CREATE TABLE IF NOT EXISTS public.role_audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  action text NOT NULL,
  target_user_id uuid NOT NULL,
  role app_role NOT NULL,
  performed_by uuid NOT NULL,
  performed_at timestamptz NOT NULL DEFAULT now()
);

-- Enable RLS on audit log
ALTER TABLE public.role_audit_log ENABLE ROW LEVEL SECURITY;

-- Only admins can view audit logs
CREATE POLICY "Admins can view role audit logs"
ON public.role_audit_log
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- System can insert audit logs (via trigger)
CREATE POLICY "System can insert audit logs"
ON public.role_audit_log
FOR INSERT
WITH CHECK (true);

-- Create trigger function to log role changes
CREATE OR REPLACE FUNCTION public.log_role_changes()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.role_audit_log (action, target_user_id, role, performed_by)
    VALUES ('INSERT', NEW.user_id, NEW.role, auth.uid());
    RETURN NEW;
  ELSIF TG_OP = 'UPDATE' THEN
    INSERT INTO public.role_audit_log (action, target_user_id, role, performed_by)
    VALUES ('UPDATE', NEW.user_id, NEW.role, auth.uid());
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    INSERT INTO public.role_audit_log (action, target_user_id, role, performed_by)
    VALUES ('DELETE', OLD.user_id, OLD.role, auth.uid());
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$;

-- Create trigger for role changes
DROP TRIGGER IF EXISTS on_role_change ON public.user_roles;
CREATE TRIGGER on_role_change
  AFTER INSERT OR UPDATE OR DELETE ON public.user_roles
  FOR EACH ROW EXECUTE FUNCTION public.log_role_changes();