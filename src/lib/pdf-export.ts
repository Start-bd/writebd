import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { supabase } from '@/integrations/supabase/client';

export async function generatePDF(element: HTMLElement, filename: string): Promise<Blob> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false,
    backgroundColor: '#ffffff',
  });

  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgWidth = pdfWidth;
  const imgHeight = (canvas.height * pdfWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;
  }

  return pdf.output('blob');
}

export async function uploadPDFToStorage(
  blob: Blob,
  userId: string,
  documentId: string
): Promise<string> {
  const filename = `${userId}/${documentId}/${Date.now()}.pdf`;
  
  const { data, error } = await supabase.storage
    .from('exports')
    .upload(filename, blob, {
      contentType: 'application/pdf',
      upsert: true,
    });

  if (error) throw error;
  return data.path;
}

export async function createExportRecord(
  documentId: string,
  userId: string,
  filePath: string
): Promise<void> {
  const { error } = await supabase.from('exports').insert({
    document_id: documentId,
    user_id: userId,
    format: 'pdf',
    file_path: filePath,
  });

  if (error) throw error;
}

export async function downloadPDF(
  element: HTMLElement,
  filename: string,
  userId?: string,
  documentId?: string
): Promise<void> {
  const blob = await generatePDF(element, filename);

  // If user is logged in and has a document ID, save to storage
  if (userId && documentId) {
    const filePath = await uploadPDFToStorage(blob, userId, documentId);
    await createExportRecord(documentId, userId, filePath);
  }

  // Download the file
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
