
-- 1. Fix role_audit_log: remove public INSERT policy. The log_role_changes() trigger
--    runs SECURITY DEFINER so it bypasses RLS and continues to insert audit rows.
DROP POLICY IF EXISTS "System can insert audit logs" ON public.role_audit_log;

-- Allow performed_by to be NULL for system-initiated actions (e.g. signup, where auth.uid() is null)
ALTER TABLE public.role_audit_log ALTER COLUMN performed_by DROP NOT NULL;

-- 2. Tighten exports UPDATE policy: ensure user can't reassign an export to another user's document.
DROP POLICY IF EXISTS "Users can update their own exports" ON public.exports;
CREATE POLICY "Users can update their own exports"
ON public.exports
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (
  auth.uid() = user_id
  AND EXISTS (
    SELECT 1 FROM public.documents d
    WHERE d.id = exports.document_id AND d.user_id = auth.uid()
  )
);

-- Also tighten INSERT to require the document belongs to the user
DROP POLICY IF EXISTS "Users can create their own exports" ON public.exports;
CREATE POLICY "Users can create their own exports"
ON public.exports
FOR INSERT
TO authenticated
WITH CHECK (
  auth.uid() = user_id
  AND EXISTS (
    SELECT 1 FROM public.documents d
    WHERE d.id = exports.document_id AND d.user_id = auth.uid()
  )
);

-- 3. Restrict EXECUTE on SECURITY DEFINER functions so they aren't callable directly by anon/authenticated.
--    These functions are used inside RLS policies (which run as the policy owner), so revoking
--    EXECUTE from anon/authenticated does not break RLS evaluation.
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM anon, authenticated, public;
