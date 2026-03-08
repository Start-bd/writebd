
-- Fix: Convert all RESTRICTIVE grant policies to PERMISSIVE across all 9 tables.

-- ============================================
-- TABLE: profiles
-- ============================================
DROP POLICY IF EXISTS "Users can view their own profile" ON public.profiles;
CREATE POLICY "Users can view their own profile" ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;
CREATE POLICY "Users can update their own profile" ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can delete their own profile" ON public.profiles;
CREATE POLICY "Users can delete their own profile" ON public.profiles FOR DELETE TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "Admins can view all profiles" ON public.profiles;
CREATE POLICY "Admins can view all profiles" ON public.profiles FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- ============================================
-- TABLE: documents
-- ============================================
DROP POLICY IF EXISTS "Users can view their own documents" ON public.documents;
CREATE POLICY "Users can view their own documents" ON public.documents FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create their own documents" ON public.documents;
CREATE POLICY "Users can create their own documents" ON public.documents FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own documents" ON public.documents;
CREATE POLICY "Users can update their own documents" ON public.documents FOR UPDATE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own documents" ON public.documents;
CREATE POLICY "Users can delete their own documents" ON public.documents FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Admins can view all documents" ON public.documents;
CREATE POLICY "Admins can view all documents" ON public.documents FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- ============================================
-- TABLE: exports
-- ============================================
DROP POLICY IF EXISTS "Users can view their own exports" ON public.exports;
CREATE POLICY "Users can view their own exports" ON public.exports FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create their own exports" ON public.exports;
CREATE POLICY "Users can create their own exports" ON public.exports FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own exports" ON public.exports;
CREATE POLICY "Users can update their own exports" ON public.exports FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own exports" ON public.exports;
CREATE POLICY "Users can delete their own exports" ON public.exports FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Admins can view all exports" ON public.exports;
CREATE POLICY "Admins can view all exports" ON public.exports FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- ============================================
-- TABLE: generation_history
-- ============================================
DROP POLICY IF EXISTS "Users can view their own history" ON public.generation_history;
CREATE POLICY "Users can view their own history" ON public.generation_history FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own history" ON public.generation_history;
CREATE POLICY "Users can insert their own history" ON public.generation_history FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own history" ON public.generation_history;
CREATE POLICY "Users can delete their own history" ON public.generation_history FOR DELETE TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Admins can view all generation history" ON public.generation_history;
CREATE POLICY "Admins can view all generation history" ON public.generation_history FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins can update generation history" ON public.generation_history;
CREATE POLICY "Admins can update generation history" ON public.generation_history FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- ============================================
-- TABLE: user_roles
-- ============================================
DROP POLICY IF EXISTS "Users can view their own roles" ON public.user_roles;
CREATE POLICY "Users can view their own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Admins can view all roles" ON public.user_roles;
CREATE POLICY "Admins can view all roles" ON public.user_roles FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins can insert roles for others" ON public.user_roles;
CREATE POLICY "Admins can insert roles for others" ON public.user_roles FOR INSERT TO authenticated WITH CHECK (has_role(auth.uid(), 'admin'::app_role) AND user_id <> auth.uid());

DROP POLICY IF EXISTS "Admins can update roles for others" ON public.user_roles;
CREATE POLICY "Admins can update roles for others" ON public.user_roles FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role) AND user_id <> auth.uid());

DROP POLICY IF EXISTS "Admins can delete roles for others" ON public.user_roles;
CREATE POLICY "Admins can delete roles for others" ON public.user_roles FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role) AND user_id <> auth.uid());

-- ============================================
-- TABLE: daily_usage_quotas
-- ============================================
DROP POLICY IF EXISTS "Users can view own quota" ON public.daily_usage_quotas;
CREATE POLICY "Users can view own quota" ON public.daily_usage_quotas FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users cannot insert quotas" ON public.daily_usage_quotas;
CREATE POLICY "Users cannot insert quotas" ON public.daily_usage_quotas AS RESTRICTIVE FOR INSERT TO authenticated WITH CHECK (false);

DROP POLICY IF EXISTS "Users cannot update quotas" ON public.daily_usage_quotas;
CREATE POLICY "Users cannot update quotas" ON public.daily_usage_quotas AS RESTRICTIVE FOR UPDATE TO authenticated USING (false);

DROP POLICY IF EXISTS "Users cannot delete quotas" ON public.daily_usage_quotas;
CREATE POLICY "Users cannot delete quotas" ON public.daily_usage_quotas AS RESTRICTIVE FOR DELETE TO authenticated USING (false);

-- ============================================
-- TABLE: contact_messages
-- ============================================
DROP POLICY IF EXISTS "Anyone can submit contact messages" ON public.contact_messages;
CREATE POLICY "Anyone can submit contact messages" ON public.contact_messages FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view all contact messages" ON public.contact_messages;
CREATE POLICY "Admins can view all contact messages" ON public.contact_messages FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins can update contact messages" ON public.contact_messages;
CREATE POLICY "Admins can update contact messages" ON public.contact_messages FOR UPDATE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins can delete contact messages" ON public.contact_messages;
CREATE POLICY "Admins can delete contact messages" ON public.contact_messages FOR DELETE TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

-- ============================================
-- TABLE: tool_analytics
-- ============================================
DROP POLICY IF EXISTS "Anyone can insert tool analytics" ON public.tool_analytics;
CREATE POLICY "Anyone can insert tool analytics" ON public.tool_analytics FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view all tool analytics" ON public.tool_analytics;
CREATE POLICY "Admins can view all tool analytics" ON public.tool_analytics FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Users can view their own analytics" ON public.tool_analytics;
CREATE POLICY "Users can view their own analytics" ON public.tool_analytics FOR SELECT TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "No one can update tool analytics" ON public.tool_analytics;
CREATE POLICY "No one can update tool analytics" ON public.tool_analytics AS RESTRICTIVE FOR UPDATE USING (false);

DROP POLICY IF EXISTS "No one can delete tool analytics" ON public.tool_analytics;
CREATE POLICY "No one can delete tool analytics" ON public.tool_analytics AS RESTRICTIVE FOR DELETE USING (false);

-- ============================================
-- TABLE: role_audit_log
-- ============================================
DROP POLICY IF EXISTS "System can insert audit logs" ON public.role_audit_log;
CREATE POLICY "System can insert audit logs" ON public.role_audit_log FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Admins can view role audit logs" ON public.role_audit_log;
CREATE POLICY "Admins can view role audit logs" ON public.role_audit_log FOR SELECT TO authenticated USING (has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "No one can update audit logs" ON public.role_audit_log;
CREATE POLICY "No one can update audit logs" ON public.role_audit_log AS RESTRICTIVE FOR UPDATE USING (false);

DROP POLICY IF EXISTS "No one can delete audit logs" ON public.role_audit_log;
CREATE POLICY "No one can delete audit logs" ON public.role_audit_log AS RESTRICTIVE FOR DELETE USING (false);
