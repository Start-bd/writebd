-- Create daily_usage_quotas table to track usage
CREATE TABLE public.daily_usage_quotas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  ip_address TEXT,
  usage_date DATE NOT NULL DEFAULT CURRENT_DATE,
  generation_count INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  
  -- Constraint: Either user_id OR ip_address must be set (not both null)
  CONSTRAINT user_or_ip_required CHECK (user_id IS NOT NULL OR ip_address IS NOT NULL)
);

-- Enable Row-Level Security
ALTER TABLE public.daily_usage_quotas ENABLE ROW LEVEL SECURITY;

-- Create unique partial indexes for upsert operations
CREATE UNIQUE INDEX idx_unique_user_date ON public.daily_usage_quotas(user_id, usage_date) WHERE user_id IS NOT NULL;
CREATE UNIQUE INDEX idx_unique_ip_date ON public.daily_usage_quotas(ip_address, usage_date) WHERE ip_address IS NOT NULL;

-- Create index for fast lookups
CREATE INDEX idx_daily_usage_date ON public.daily_usage_quotas(usage_date);

-- RLS Policy: Service role can manage all (for edge function)
CREATE POLICY "Service role can manage quotas"
  ON public.daily_usage_quotas FOR ALL
  TO service_role
  USING (true) WITH CHECK (true);

-- Users can view their own quota
CREATE POLICY "Users can view own quota"
  ON public.daily_usage_quotas FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Add trigger for updated_at
CREATE TRIGGER update_daily_usage_quotas_updated_at
  BEFORE UPDATE ON public.daily_usage_quotas
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();