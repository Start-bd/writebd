import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { useDocuments } from '@/hooks/useDocuments';
import { useToast } from '@/hooks/use-toast';
import { downloadPDF } from '@/lib/pdf-export';
import { ResumeData, DesignSettings, defaultResumeData, defaultDesignSettings, templateConfigs } from '@/lib/resume-templates';
import { OneColumnATS, TwoColumnSidebar, HeaderBar, TimelineLite, CardsBoxed } from '@/components/resume/templates';
import { FileUser, Download, Save, Eye, Palette, Plus, Trash2 } from 'lucide-react';
import RelatedTools from '@/components/RelatedTools';
import { BreadcrumbStructuredData } from '@/components/SEO/StructuredData';

const ResumeStudio = () => {
  const { user } = useAuth();
  const { createDocument } = useDocuments();
  const { toast } = useToast();
  const navigate = useNavigate();
  const previewRef = useRef<HTMLDivElement>(null);

  const [data, setData] = useState<ResumeData>(defaultResumeData);
  const [settings, setSettings] = useState<DesignSettings>(defaultDesignSettings);
  const [templateId, setTemplateId] = useState('T01');
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);

  const updateBasics = (field: keyof ResumeData['basics'], value: any) => {
    setData(prev => ({ ...prev, basics: { ...prev.basics, [field]: value } }));
  };

  const addExperience = () => {
    setData(prev => ({
      ...prev,
      experience: [...prev.experience, { company: '', role: '', start: '', end: '', bullets: [''] }]
    }));
  };

  const addEducation = () => {
    setData(prev => ({
      ...prev,
      education: [...prev.education, { school: '', degree: '', year: '' }]
    }));
  };

  const handleSave = async () => {
    if (!user) {
      toast({ title: 'Please login to save', variant: 'destructive' });
      navigate('/auth');
      return;
    }
    setSaving(true);
    const doc = await createDocument('resume', data.basics.name || 'Untitled Resume', 'en', data, templateId, settings);
    setSaving(false);
    if (doc) toast({ title: 'Resume saved!' });
  };

  const handleDownload = async () => {
    if (!user) {
      toast({ title: 'Please login to download', variant: 'destructive' });
      navigate('/auth');
      return;
    }
    if (!previewRef.current) return;
    await downloadPDF(previewRef.current, data.basics.name || 'resume', user.id);
    toast({ title: 'PDF downloaded!' });
  };

  const renderTemplate = () => {
    const config = templateConfigs.find(t => t.id === templateId);
    const props = { data, settings, templateId };
    
    switch (config?.family) {
      case 'TwoColumnSidebar': return <TwoColumnSidebar {...props} />;
      case 'HeaderBar': return <HeaderBar {...props} />;
      case 'TimelineLite': return <TimelineLite {...props} />;
      case 'CardsBoxed': return <CardsBoxed {...props} />;
      default: return <OneColumnATS {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Resume Studio - Free CV & Resume Builder | WriteBD</title>
        <meta name="description" content="Create professional resumes and CVs with 20+ ATS-friendly templates. Free resume builder with live preview, PDF export, and customizable designs for Bangladesh job market." />
        <meta name="keywords" content="resume builder, CV maker, free resume, ATS resume, professional CV, job application, Bangladesh resume, জীবনবৃত্তান্ত, সিভি তৈরি, WriteBD" />
        <link rel="canonical" href="https://writebd.com/tools/cv-resume" />
        
        <meta property="og:title" content="Resume Studio - Free CV & Resume Builder | WriteBD" />
        <meta property="og:description" content="Create professional resumes with 20+ ATS-friendly templates. Free resume builder for Bangladesh." />
        <meta property="og:url" content="https://writebd.com/tools/cv-resume" />
        <meta property="og:type" content="website" />
      </Helmet>
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Tools', url: '/tools' },
          { name: 'Resume Studio', url: '/tools/cv-resume' },
        ]}
      />
      
      <Header />
      
      <main className="container mx-auto px-4 py-8 pt-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">Home (হোম)</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/tools" className="hover:text-primary transition-colors">Tools (টুলস)</Link></li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-foreground" aria-current="page">Resume Studio (রিজিউমে স্টুডিও)</li>
          </ol>
        </nav>
        <div className="flex items-center gap-3 mb-6">
          <FileUser className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Resume Studio</h1>
            <p className="text-muted-foreground">Create professional resumes with 20 templates</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Editor Panel */}
          <div className="space-y-4">
            <Card className="p-4">
              <Tabs defaultValue="content">
                <TabsList className="mb-4">
                  <TabsTrigger value="content">Content</TabsTrigger>
                  <TabsTrigger value="design"><Palette className="w-4 h-4 mr-1" /> Design</TabsTrigger>
                  <TabsTrigger value="templates">Templates</TabsTrigger>
                </TabsList>

                <TabsContent value="content" className="space-y-4">
                  {/* Basics */}
                  <div className="space-y-3">
                    <h3 className="font-semibold">Personal Info</h3>
                    <Input placeholder="Full Name" value={data.basics.name} onChange={e => updateBasics('name', e.target.value)} />
                    <Input placeholder="Job Title" value={data.basics.title} onChange={e => updateBasics('title', e.target.value)} />
                    <div className="grid grid-cols-2 gap-2">
                      <Input placeholder="Email" value={data.basics.email} onChange={e => updateBasics('email', e.target.value)} />
                      <Input placeholder="Phone" value={data.basics.phone} onChange={e => updateBasics('phone', e.target.value)} />
                    </div>
                    <Input placeholder="Location" value={data.basics.location} onChange={e => updateBasics('location', e.target.value)} />
                  </div>

                  {/* Summary */}
                  <div className="space-y-2">
                    <h3 className="font-semibold">Summary</h3>
                    <Textarea placeholder="Professional summary..." value={data.summary} onChange={e => setData(prev => ({ ...prev, summary: e.target.value }))} />
                  </div>

                  {/* Skills */}
                  <div className="space-y-2">
                    <h3 className="font-semibold">Skills (comma separated)</h3>
                    <Input placeholder="React, TypeScript, Node.js..." value={data.skills.join(', ')} onChange={e => setData(prev => ({ ...prev, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))} />
                  </div>

                  {/* Experience */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold">Experience</h3>
                      <Button size="sm" variant="outline" onClick={addExperience}><Plus className="w-4 h-4" /></Button>
                    </div>
                    {data.experience.map((exp, i) => (
                      <Card key={i} className="p-3 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <Input placeholder="Company" value={exp.company} onChange={e => {
                            const updated = [...data.experience];
                            updated[i].company = e.target.value;
                            setData(prev => ({ ...prev, experience: updated }));
                          }} />
                          <Input placeholder="Role" value={exp.role} onChange={e => {
                            const updated = [...data.experience];
                            updated[i].role = e.target.value;
                            setData(prev => ({ ...prev, experience: updated }));
                          }} />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <Input placeholder="Start" value={exp.start} onChange={e => {
                            const updated = [...data.experience];
                            updated[i].start = e.target.value;
                            setData(prev => ({ ...prev, experience: updated }));
                          }} />
                          <Input placeholder="End" value={exp.end} onChange={e => {
                            const updated = [...data.experience];
                            updated[i].end = e.target.value;
                            setData(prev => ({ ...prev, experience: updated }));
                          }} />
                        </div>
                        <Textarea placeholder="Bullet points (one per line)" value={exp.bullets.join('\n')} onChange={e => {
                          const updated = [...data.experience];
                          updated[i].bullets = e.target.value.split('\n').filter(Boolean);
                          setData(prev => ({ ...prev, experience: updated }));
                        }} />
                      </Card>
                    ))}
                  </div>

                  {/* Education */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold">Education</h3>
                      <Button size="sm" variant="outline" onClick={addEducation}><Plus className="w-4 h-4" /></Button>
                    </div>
                    {data.education.map((edu, i) => (
                      <Card key={i} className="p-3 space-y-2">
                        <Input placeholder="School" value={edu.school} onChange={e => {
                          const updated = [...data.education];
                          updated[i].school = e.target.value;
                          setData(prev => ({ ...prev, education: updated }));
                        }} />
                        <div className="grid grid-cols-2 gap-2">
                          <Input placeholder="Degree" value={edu.degree} onChange={e => {
                            const updated = [...data.education];
                            updated[i].degree = e.target.value;
                            setData(prev => ({ ...prev, education: updated }));
                          }} />
                          <Input placeholder="Year" value={edu.year} onChange={e => {
                            const updated = [...data.education];
                            updated[i].year = e.target.value;
                            setData(prev => ({ ...prev, education: updated }));
                          }} />
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="design" className="space-y-4">
                  <div className="space-y-2">
                    <Label>Theme</Label>
                    <Select value={settings.theme} onValueChange={v => setSettings(prev => ({ ...prev, theme: v as any }))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="neutral">Neutral</SelectItem>
                        <SelectItem value="blue">Blue</SelectItem>
                        <SelectItem value="green">Green</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Font</Label>
                    <Select value={settings.font} onValueChange={v => setSettings(prev => ({ ...prev, font: v as any }))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inter">Inter</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                        <SelectItem value="serif">Serif</SelectItem>
                        <SelectItem value="mono">Monospace</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Spacing</Label>
                    <Select value={settings.spacing} onValueChange={v => setSettings(prev => ({ ...prev, spacing: v as any }))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="spacious">Spacious</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>

                <TabsContent value="templates">
                  <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
                    {templateConfigs.map(t => (
                      <Card
                        key={t.id}
                        className={`p-3 cursor-pointer transition-all ${templateId === t.id ? 'ring-2 ring-primary' : 'hover:bg-muted'}`}
                        onClick={() => setTemplateId(t.id)}
                      >
                        <div className="text-2xl mb-1">{t.preview}</div>
                        <p className="text-sm font-medium">{t.name}</p>
                        {t.isATS && <span className="text-xs text-green-600">ATS-Friendly</span>}
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </Card>

            {/* Actions */}
            <div className="flex gap-2">
              <Button onClick={handleSave} disabled={saving}><Save className="w-4 h-4 mr-1" /> Save</Button>
              <Button variant="outline" onClick={handleDownload}><Download className="w-4 h-4 mr-1" /> Download PDF</Button>
              <Button variant="ghost" className="lg:hidden" onClick={() => setShowPreview(true)}><Eye className="w-4 h-4 mr-1" /> Preview</Button>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="hidden lg:block">
            <Card className="p-4 overflow-auto max-h-[calc(100vh-200px)]">
              <div ref={previewRef} className="bg-white">
                {renderTemplate()}
              </div>
            </Card>
          </div>
        </div>

        {/* Mobile Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 z-50 bg-background p-4 overflow-auto lg:hidden">
            <div className="flex justify-between mb-4">
              <h2 className="font-semibold">Preview</h2>
              <Button variant="ghost" onClick={() => setShowPreview(false)}>Close</Button>
            </div>
            <div ref={previewRef} className="bg-white">
              {renderTemplate()}
            </div>
          </div>
        )}
        
        {/* Related Tools */}
        <div className="mt-8">
          <RelatedTools currentContentType="cv" />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ResumeStudio;
