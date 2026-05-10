DROP POLICY IF EXISTS "Users can upload their own exports" ON storage.objects;
CREATE POLICY "Users can upload their own exports"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'exports'
  AND (auth.uid())::text = (storage.foldername(name))[1]
  AND EXISTS (
    SELECT 1 FROM public.documents d
    WHERE d.id::text = (storage.foldername(name))[2]
      AND d.user_id = auth.uid()
  )
);