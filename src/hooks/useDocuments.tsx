import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { useToast } from './use-toast';
import type { ResumeData, DesignSettings } from '@/lib/resume-templates';
import type { LetterData } from '@/lib/government-letters';
import type { Json } from '@/integrations/supabase/types';

export interface Document {
  id: string;
  user_id: string;
  doc_type: string;
  title: string;
  language: string;
  content_json: Json | null;
  content_text: string | null;
  template_id: string | null;
  design_settings: Json | null;
  created_at: string;
  updated_at: string;
}

export function useDocuments() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchDocuments = async () => {
    if (!user) {
      setDocuments([]);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      setDocuments(data || []);
    } catch (error: any) {
      toast({
        title: 'Error fetching documents',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [user]);

  const createDocument = async (
    docType: 'resume' | 'govt_letter',
    title: string,
    language: 'bn' | 'en',
    contentJson: ResumeData | LetterData,
    templateId?: string,
    designSettings?: DesignSettings
  ): Promise<Document | null> => {
    if (!user) {
      toast({
        title: 'Login required',
        description: 'Please login to save documents',
        variant: 'destructive',
      });
      return null;
    }

    try {
      const { data, error } = await supabase
        .from('documents')
        .insert({
          user_id: user.id,
          doc_type: docType,
          title,
          language,
          content_json: contentJson as any,
          template_id: templateId,
          design_settings: designSettings as any,
        })
        .select()
        .single();

      if (error) throw error;

      toast({ title: 'Document saved successfully' });
      await fetchDocuments();
      return data as Document;
    } catch (error: any) {
      toast({
        title: 'Error saving document',
        description: error.message,
        variant: 'destructive',
      });
      return null;
    }
  };

  const updateDocument = async (
    id: string,
    updates: Partial<{
      title: string;
      content_json: ResumeData | LetterData;
      content_text: string;
      template_id: string;
      design_settings: DesignSettings;
    }>
  ): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('documents')
        .update(updates as any)
        .eq('id', id);

      if (error) throw error;

      toast({ title: 'Document updated' });
      await fetchDocuments();
      return true;
    } catch (error: any) {
      toast({
        title: 'Error updating document',
        description: error.message,
        variant: 'destructive',
      });
      return false;
    }
  };

  const deleteDocument = async (id: string): Promise<boolean> => {
    try {
      const { error } = await supabase
        .from('documents')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({ title: 'Document deleted' });
      await fetchDocuments();
      return true;
    } catch (error: any) {
      toast({
        title: 'Error deleting document',
        description: error.message,
        variant: 'destructive',
      });
      return false;
    }
  };

  const duplicateDocument = async (id: string): Promise<Document | null> => {
    const doc = documents.find((d) => d.id === id);
    if (!doc || !user) return null;

    try {
      const { data, error } = await supabase
        .from('documents')
        .insert({
          user_id: user.id,
          doc_type: doc.doc_type,
          title: `${doc.title} (Copy)`,
          language: doc.language,
          content_json: doc.content_json as any,
          template_id: doc.template_id,
          design_settings: doc.design_settings as any,
        })
        .select()
        .single();

      if (error) throw error;

      toast({ title: 'Document duplicated' });
      await fetchDocuments();
      return data as Document;
    } catch (error: any) {
      toast({
        title: 'Error duplicating document',
        description: error.message,
        variant: 'destructive',
      });
      return null;
    }
  };

  const getLatestExportUrl = async (documentId: string): Promise<string | null> => {
    try {
      const { data, error } = await supabase
        .from('exports')
        .select('file_path')
        .eq('document_id', documentId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (error || !data) return null;

      const { data: urlData } = await supabase.storage
        .from('exports')
        .createSignedUrl(data.file_path, 3600); // 1 hour

      return urlData?.signedUrl || null;
    } catch {
      return null;
    }
  };

  return {
    documents,
    loading,
    fetchDocuments,
    createDocument,
    updateDocument,
    deleteDocument,
    duplicateDocument,
    getLatestExportUrl,
  };
}
