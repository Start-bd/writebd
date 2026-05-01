-- Explicitly block anonymous reads on daily_usage_quotas (defense in depth)
CREATE POLICY "Block anonymous access to quotas"
ON public.daily_usage_quotas
AS RESTRICTIVE
FOR ALL
TO anon
USING (false)
WITH CHECK (false);

-- Block updates to exports in storage bucket (only inserts/deletes allowed for users)
CREATE POLICY "Block updates to exports bucket"
ON storage.objects
AS RESTRICTIVE
FOR UPDATE
TO authenticated, anon
USING (bucket_id <> 'exports')
WITH CHECK (bucket_id <> 'exports');