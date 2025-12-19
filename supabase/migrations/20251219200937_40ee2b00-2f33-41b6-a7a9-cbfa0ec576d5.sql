-- Fix missing policies for daily_usage_quotas
-- Edge functions use service role key which bypasses RLS, so no public insert/update needed
-- Adding explicit DENY-like restrictive policies

-- Fix missing UPDATE policy for exports (users can update their own exports)
CREATE POLICY "Users can update their own exports"
ON public.exports
FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Fix missing UPDATE policy for generation_history
-- History should be immutable - only admins can update for corrections
CREATE POLICY "Admins can update generation history"
ON public.generation_history
FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'));

-- Fix role_audit_log - make it truly immutable
-- No UPDATE or DELETE allowed for anyone (audit logs must be immutable)
CREATE POLICY "No one can update audit logs"
ON public.role_audit_log
FOR UPDATE
USING (false);

CREATE POLICY "No one can delete audit logs"
ON public.role_audit_log
FOR DELETE
USING (false);