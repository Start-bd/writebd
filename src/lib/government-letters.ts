export interface LetterType {
  id: string;
  nameEn: string;
  nameBn: string;
  description: string;
  fields: LetterField[];
}

export interface LetterField {
  id: string;
  labelEn: string;
  labelBn: string;
  type: 'text' | 'textarea' | 'date' | 'select' | 'bullets';
  required: boolean;
  placeholder?: string;
  options?: { value: string; labelEn: string; labelBn: string }[];
}

export interface LetterData {
  letterType: string;
  language: 'bn' | 'en';
  tone: 'very_formal' | 'formal' | 'neutral';
  officeHeader: string;
  letterNumber: string;
  date: string;
  receiverDesignation: string;
  receiverOffice: string;
  receiverAddress: string;
  subject: string;
  bodyFacts: string[];
  reference: string;
  signatoryName: string;
  signatoryDesignation: string;
  ccList: string[];
}

const commonFields: LetterField[] = [
  { id: 'officeHeader', labelEn: 'Office/Organization Header', labelBn: 'অফিস/সংস্থার শিরোনাম', type: 'textarea', required: true },
  { id: 'letterNumber', labelEn: 'Letter/Memo Number', labelBn: 'পত্র/স্মারক নম্বর', type: 'text', required: false },
  { id: 'date', labelEn: 'Date', labelBn: 'তারিখ', type: 'date', required: true },
  { id: 'receiverDesignation', labelEn: 'Receiver Designation', labelBn: 'প্রাপকের পদবি', type: 'text', required: true },
  { id: 'receiverOffice', labelEn: 'Receiver Office', labelBn: 'প্রাপকের অফিস', type: 'text', required: true },
  { id: 'receiverAddress', labelEn: 'Receiver Address', labelBn: 'প্রাপকের ঠিকানা', type: 'textarea', required: false },
  { id: 'subject', labelEn: 'Subject', labelBn: 'বিষয়', type: 'text', required: true },
  { id: 'bodyFacts', labelEn: 'Body/Facts', labelBn: 'মূল বিষয়বস্তু', type: 'bullets', required: true },
  { id: 'reference', labelEn: 'Reference', labelBn: 'সূত্র', type: 'text', required: false },
  { id: 'signatoryName', labelEn: 'Signatory Name', labelBn: 'স্বাক্ষরকারীর নাম', type: 'text', required: true },
  { id: 'signatoryDesignation', labelEn: 'Signatory Designation', labelBn: 'স্বাক্ষরকারীর পদবি', type: 'text', required: true },
  { id: 'ccList', labelEn: 'CC List', labelBn: 'অনুলিপি', type: 'bullets', required: false },
];

export const letterTypes: LetterType[] = [
  {
    id: 'official_letter',
    nameEn: 'Official Letter',
    nameBn: 'সরকারি পত্র',
    description: 'Standard official correspondence between government offices',
    fields: commonFields,
  },
  {
    id: 'office_memorandum',
    nameEn: 'Office Memorandum',
    nameBn: 'অফিস মেমোরেন্ডাম',
    description: 'Internal communication within an office or department',
    fields: commonFields,
  },
  {
    id: 'office_order',
    nameEn: 'Office Order',
    nameBn: 'অফিস আদেশ',
    description: 'Administrative orders for internal matters',
    fields: commonFields,
  },
  {
    id: 'circular',
    nameEn: 'Circular',
    nameBn: 'পরিপত্র',
    description: 'General instructions sent to multiple recipients',
    fields: commonFields,
  },
  {
    id: 'demi_official',
    nameEn: 'Demi Official Letter (D.O.)',
    nameBn: 'ডেমি অফিসিয়াল পত্র',
    description: 'Semi-formal letter for personal attention',
    fields: commonFields,
  },
  {
    id: 'unofficial_note',
    nameEn: 'Unofficial Note',
    nameBn: 'অনানুষ্ঠানিক নোট',
    description: 'Informal internal notes',
    fields: commonFields,
  },
  {
    id: 'endorsement',
    nameEn: 'Endorsement',
    nameBn: 'পৃষ্ঠাঙ্কন',
    description: 'Forwarding document with comments',
    fields: commonFields,
  },
  {
    id: 'notification',
    nameEn: 'Notification',
    nameBn: 'প্রজ্ঞাপন',
    description: 'Official public announcements',
    fields: commonFields,
  },
  {
    id: 'resolution',
    nameEn: 'Resolution',
    nameBn: 'প্রস্তাব',
    description: 'Formal decisions of a committee or board',
    fields: commonFields,
  },
  {
    id: 'press_note',
    nameEn: 'Press Communique / Press Note',
    nameBn: 'প্রেস কমিউনিকে/নোট',
    description: 'Official statements for media',
    fields: commonFields,
  },
];

export const defaultLetterData: LetterData = {
  letterType: 'official_letter',
  language: 'bn',
  tone: 'formal',
  officeHeader: '',
  letterNumber: '',
  date: new Date().toISOString().split('T')[0],
  receiverDesignation: '',
  receiverOffice: '',
  receiverAddress: '',
  subject: '',
  bodyFacts: [''],
  reference: '',
  signatoryName: '',
  signatoryDesignation: '',
  ccList: [],
};
