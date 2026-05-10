DROP POLICY IF EXISTS "Users can update their own exports" ON public.exports;
DROP POLICY IF EXISTS "Admins can update generation history" ON public.generation_history;
CREATE POLICY "Block all updates to exports" ON public.exports AS RESTRICTIVE FOR UPDATE TO authenticated, anon USING (false) WITH CHECK (false);
CREATE POLICY "Block all updates to generation history" ON public.generation_history AS RESTRICTIVE FOR UPDATE TO authenticated, anon USING (false) WITH CHECK (false);