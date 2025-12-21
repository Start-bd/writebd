-- Create tool_analytics table to track AI tool usage
CREATE TABLE public.tool_analytics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  tool_name TEXT NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  session_id TEXT,
  ip_hash TEXT,
  language TEXT DEFAULT 'en',
  tone TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX idx_tool_analytics_tool_name ON public.tool_analytics(tool_name);
CREATE INDEX idx_tool_analytics_created_at ON public.tool_analytics(created_at);
CREATE INDEX idx_tool_analytics_user_id ON public.tool_analytics(user_id);

-- Enable RLS
ALTER TABLE public.tool_analytics ENABLE ROW LEVEL SECURITY;

-- Anyone can insert analytics (anonymous tracking)
CREATE POLICY "Anyone can insert tool analytics"
ON public.tool_analytics
FOR INSERT
WITH CHECK (true);

-- Only admins can view all analytics
CREATE POLICY "Admins can view all tool analytics"
ON public.tool_analytics
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Users can view their own analytics
CREATE POLICY "Users can view their own analytics"
ON public.tool_analytics
FOR SELECT
USING (auth.uid() = user_id);

-- No update or delete allowed (analytics are immutable)
CREATE POLICY "No one can update tool analytics"
ON public.tool_analytics
FOR UPDATE
USING (false);

CREATE POLICY "No one can delete tool analytics"
ON public.tool_analytics
FOR DELETE
USING (false);

-- Add comment for documentation
COMMENT ON TABLE public.tool_analytics IS 'Tracks usage of AI writing tools for analytics and improvement';