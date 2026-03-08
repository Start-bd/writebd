-- Fix generation_history table: restrict to authenticated users only
-- Drop existing policies
DROP POLICY IF EXISTS "Users can view their own history" ON public.generation_history;
DROP POLICY IF EXISTS "Users can insert their own history" ON public.generation_history;
DROP POLICY IF EXISTS "Users can delete their own history" ON public.generation_history;
DROP POLICY IF EXISTS "Admins can view all generation history" ON public.generation_history;
DROP POLICY IF EXISTS "Admins can update generation history" ON public.generation_history;

-- Recreate policies for authenticated users only
CREATE POLICY "Users can view their own history"
ON public.generation_history
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own history"
ON public.generation_history
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own history"
ON public.generation_history
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all generation history"
ON public.generation_history
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update generation history"
ON public.generation_history
FOR UPDATE
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));