-- Block direct client inserts on role_audit_log; trigger (SECURITY DEFINER) bypasses RLS
CREATE POLICY "Block direct inserts to role audit log"
ON public.role_audit_log
AS RESTRICTIVE
FOR INSERT
TO authenticated, anon
WITH CHECK (false);

-- Restrict exports.file_path to a path the user actually owns
CREATE POLICY "Export file_path must match user and document"
ON public.exports
AS RESTRICTIVE
FOR INSERT
TO authenticated, anon
WITH CHECK (
  file_path LIKE (auth.uid()::text || '/' || document_id::text || '/%')
);