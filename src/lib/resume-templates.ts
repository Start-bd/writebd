export interface ResumeBasics {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  links: { label: string; url: string }[];
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  bullets: string[];
}

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export interface Project {
  name: string;
  description: string;
  link?: string;
}

export interface ResumeData {
  basics: ResumeBasics;
  summary: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
  certifications: string[];
  languages: string[];
}

export interface DesignSettings {
  theme: 'neutral' | 'blue' | 'green' | 'dark';
  font: 'inter' | 'system' | 'serif' | 'mono';
  spacing: 'compact' | 'normal' | 'spacious';
  sectionOrder: string[];
  hiddenSections: string[];
}

export interface TemplateConfig {
  id: string;
  name: string;
  family: 'OneColumnATS' | 'TwoColumnSidebar' | 'HeaderBar' | 'TimelineLite' | 'CardsBoxed';
  isATS: boolean;
  preview: string;
}

export const templateConfigs: TemplateConfig[] = [
  // OneColumnATS - T01-T04 (ATS-friendly)
  { id: 'T01', name: 'Classic Professional', family: 'OneColumnATS', isATS: true, preview: '📄' },
  { id: 'T02', name: 'Clean Minimal', family: 'OneColumnATS', isATS: true, preview: '📄' },
  { id: 'T03', name: 'Executive Brief', family: 'OneColumnATS', isATS: true, preview: '📄' },
  { id: 'T04', name: 'Academic Standard', family: 'OneColumnATS', isATS: true, preview: '📄' },
  
  // TwoColumnSidebar - T05-T08 (ATS-friendly)
  { id: 'T05', name: 'Modern Sidebar', family: 'TwoColumnSidebar', isATS: true, preview: '📋' },
  { id: 'T06', name: 'Tech Focus', family: 'TwoColumnSidebar', isATS: true, preview: '📋' },
  { id: 'T07', name: 'Creative Pro', family: 'TwoColumnSidebar', isATS: true, preview: '📋' },
  { id: 'T08', name: 'Business Elite', family: 'TwoColumnSidebar', isATS: true, preview: '📋' },
  
  // HeaderBar - T09-T12 (ATS-friendly)
  { id: 'T09', name: 'Bold Header', family: 'HeaderBar', isATS: true, preview: '📊' },
  { id: 'T10', name: 'Skills Banner', family: 'HeaderBar', isATS: true, preview: '📊' },
  { id: 'T11', name: 'Impact First', family: 'HeaderBar', isATS: false, preview: '📊' },
  { id: 'T12', name: 'Dynamic Lead', family: 'HeaderBar', isATS: false, preview: '📊' },
  
  // TimelineLite - T13-T16
  { id: 'T13', name: 'Career Timeline', family: 'TimelineLite', isATS: false, preview: '📅' },
  { id: 'T14', name: 'Journey Map', family: 'TimelineLite', isATS: false, preview: '📅' },
  { id: 'T15', name: 'Progress Path', family: 'TimelineLite', isATS: false, preview: '📅' },
  { id: 'T16', name: 'Milestone View', family: 'TimelineLite', isATS: false, preview: '📅' },
  
  // CardsBoxed - T17-T20 (Creative)
  { id: 'T17', name: 'Card Stack', family: 'CardsBoxed', isATS: false, preview: '🎨' },
  { id: 'T18', name: 'Portfolio Grid', family: 'CardsBoxed', isATS: false, preview: '🎨' },
  { id: 'T19', name: 'Creative Blocks', family: 'CardsBoxed', isATS: false, preview: '🎨' },
  { id: 'T20', name: 'Designer Pro', family: 'CardsBoxed', isATS: false, preview: '🎨' },
];

export const defaultResumeData: ResumeData = {
  basics: {
    name: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    links: [],
  },
  summary: '',
  skills: [],
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  languages: [],
};

export const defaultDesignSettings: DesignSettings = {
  theme: 'neutral',
  font: 'inter',
  spacing: 'normal',
  sectionOrder: ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages'],
  hiddenSections: [],
};

export const themeColors = {
  neutral: { primary: 'hsl(var(--foreground))', accent: 'hsl(var(--muted-foreground))' },
  blue: { primary: 'hsl(210 100% 40%)', accent: 'hsl(210 100% 60%)' },
  green: { primary: 'hsl(142 76% 36%)', accent: 'hsl(142 76% 46%)' },
  dark: { primary: 'hsl(0 0% 9%)', accent: 'hsl(0 0% 30%)' },
};

export const fontFamilies = {
  inter: "'Inter', sans-serif",
  system: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  serif: "'Georgia', 'Times New Roman', serif",
  mono: "'JetBrains Mono', 'Fira Code', monospace",
};

export const spacingValues = {
  compact: { section: '0.75rem', item: '0.5rem' },
  normal: { section: '1.25rem', item: '0.75rem' },
  spacious: { section: '2rem', item: '1rem' },
};
