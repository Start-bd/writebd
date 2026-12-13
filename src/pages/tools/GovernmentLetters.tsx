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
import { useAuth } from '@/hooks/useAuth';
import { useDocuments } from '@/hooks/useDocuments';
import { useToast } from '@/hooks/use-toast';
import { downloadPDF } from '@/lib/pdf-export';
import { letterTypes, defaultLetterData, LetterData } from '@/lib/government-letters';
import { FileText, Download, Save, Eye, Plus, Trash2, Copy, ArrowLeft, ArrowRight } from 'lucide-react';
import RelatedTools from '@/components/RelatedTools';
import { BreadcrumbStructuredData } from '@/components/SEO/StructuredData';

const GovernmentLetters = () => {
  const { user } = useAuth();
  const { createDocument } = useDocuments();
  const { toast } = useToast();
  const navigate = useNavigate();
  const previewRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [data, setData] = useState<LetterData>(defaultLetterData);
  const [saving, setSaving] = useState(false);

  const selectedType = letterTypes.find(t => t.id === data.letterType);

  const updateField = (field: keyof LetterData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const addBullet = (field: 'bodyFacts' | 'ccList') => {
    setData(prev => ({ ...prev, [field]: [...prev[field], ''] }));
  };

  const updateBullet = (field: 'bodyFacts' | 'ccList', index: number, value: string) => {
    setData(prev => {
      const updated = [...prev[field]];
      updated[index] = value;
      return { ...prev, [field]: updated };
    });
  };

  const removeBullet = (field: 'bodyFacts' | 'ccList', index: number) => {
    setData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSave = async () => {
    if (!user) {
      toast({ title: 'Please login to save', variant: 'destructive' });
      navigate('/auth');
      return;
    }
    setSaving(true);
    const doc = await createDocument('govt_letter', data.subject || 'Untitled Letter', data.language, data);
    setSaving(false);
    if (doc) toast({ title: 'Letter saved!' });
  };

  const handleDownload = async () => {
    if (!user) {
      toast({ title: 'Please login to download', variant: 'destructive' });
      navigate('/auth');
      return;
    }
    if (!previewRef.current) return;
    await downloadPDF(previewRef.current, data.subject || 'letter', user.id);
    toast({ title: 'PDF downloaded!' });
  };

  const handleCopy = () => {
    if (!previewRef.current) return;
    const text = previewRef.current.innerText;
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied to clipboard!' });
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (data.language === 'bn') {
      return date.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
    }
    return date.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Government Letters Generator - সরকারি পত্র | WriteBD</title>
        <meta name="description" content="Create professional government letters, official applications, and formal correspondence in Bangla and English. Free template-based letter generator for Bangladesh." />
        <meta name="keywords" content="government letters, সরকারি পত্র, official letters, formal letters, Bangladesh, আবেদন পত্র, দরখাস্ত, WriteBD" />
        <link rel="canonical" href="https://writebd.com/tools/government-letters" />
        
        <meta property="og:title" content="Government Letters Generator - সরকারি পত্র | WriteBD" />
        <meta property="og:description" content="Create professional government letters and official applications in Bangla and English." />
        <meta property="og:url" content="https://writebd.com/tools/government-letters" />
        <meta property="og:type" content="website" />
      </Helmet>
      <BreadcrumbStructuredData
        items={[
          { name: 'Home', url: '/' },
          { name: 'Tools', url: '/tools' },
          { name: 'Government Letters', url: '/tools/government-letters' },
        ]}
      />
      
      <Header />
      
      <main className="container mx-auto px-4 py-8 pt-24">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-primary transition-colors">{data.language === 'bn' ? 'হোম' : 'Home'}</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/tools" className="hover:text-primary transition-colors">{data.language === 'bn' ? 'টুলস' : 'Tools'}</Link></li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-foreground" aria-current="page">{data.language === 'bn' ? 'সরকারি পত্র' : 'Government Letters'}</li>
          </ol>
        </nav>
        <div className="flex items-center gap-3 mb-6">
          <FileText className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-2xl font-bold">Government Letters</h1>
            <p className="text-muted-foreground">সরকারি পত্র তৈরি করুন</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-8">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                {s}
              </div>
              <span className={`text-sm ${step >= s ? 'text-foreground' : 'text-muted-foreground'}`}>
                {s === 1 ? 'Choose Type' : s === 2 ? 'Fill Details' : 'Preview'}
              </span>
              {s < 3 && <div className="w-12 h-0.5 bg-muted" />}
            </div>
          ))}
        </div>

        {/* Step 1: Choose Letter Type */}
        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {letterTypes.map(type => (
              <Card
                key={type.id}
                className={`p-4 cursor-pointer transition-all hover:shadow-md ${data.letterType === type.id ? 'ring-2 ring-primary' : ''}`}
                onClick={() => updateField('letterType', type.id)}
              >
                <h3 className="font-semibold">{type.nameEn}</h3>
                <p className="text-lg text-primary font-bengali">{type.nameBn}</p>
                <p className="text-sm text-muted-foreground mt-2">{type.description}</p>
              </Card>
            ))}
          </div>
        )}

        {/* Step 2: Fill Form */}
        {step === 2 && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-6 space-y-4">
              {/* Language & Tone */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Language / ভাষা</Label>
                  <Select value={data.language} onValueChange={v => updateField('language', v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bn">বাংলা (Bangla)</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tone / ধরন</Label>
                  <Select value={data.tone} onValueChange={v => updateField('tone', v as any)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="very_formal">Very Formal / অত্যন্ত আনুষ্ঠানিক</SelectItem>
                      <SelectItem value="formal">Formal / আনুষ্ঠানিক</SelectItem>
                      <SelectItem value="neutral">Neutral / নিরপেক্ষ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Office Header */}
              <div className="space-y-2">
                <Label>{data.language === 'bn' ? 'অফিস/সংস্থার শিরোনাম' : 'Office/Organization Header'}</Label>
                <Textarea
                  placeholder={data.language === 'bn' ? 'যেমন: গণপ্রজাতন্ত্রী বাংলাদেশ সরকার\nশিক্ষা মন্ত্রণালয়' : 'e.g., Government of the People\'s Republic of Bangladesh\nMinistry of Education'}
                  value={data.officeHeader}
                  onChange={e => updateField('officeHeader', e.target.value)}
                  rows={3}
                />
              </div>

              {/* Letter Number & Date */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{data.language === 'bn' ? 'পত্র/স্মারক নম্বর' : 'Letter/Memo Number'}</Label>
                  <Input
                    placeholder={data.language === 'bn' ? 'যেমন: শি.ম./শা.-১/২০২৪/১২৩' : 'e.g., EDU/ADM-1/2024/123'}
                    value={data.letterNumber}
                    onChange={e => updateField('letterNumber', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{data.language === 'bn' ? 'তারিখ' : 'Date'}</Label>
                  <Input
                    type="date"
                    value={data.date}
                    onChange={e => updateField('date', e.target.value)}
                  />
                </div>
              </div>

              {/* Receiver */}
              <div className="space-y-2">
                <Label>{data.language === 'bn' ? 'প্রাপকের পদবি' : 'Receiver Designation'}</Label>
                <Input
                  placeholder={data.language === 'bn' ? 'যেমন: মহাপরিচালক' : 'e.g., Director General'}
                  value={data.receiverDesignation}
                  onChange={e => updateField('receiverDesignation', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>{data.language === 'bn' ? 'প্রাপকের অফিস' : 'Receiver Office'}</Label>
                <Input
                  placeholder={data.language === 'bn' ? 'যেমন: মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তর' : 'e.g., Directorate of Secondary and Higher Education'}
                  value={data.receiverOffice}
                  onChange={e => updateField('receiverOffice', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>{data.language === 'bn' ? 'প্রাপকের ঠিকানা' : 'Receiver Address'}</Label>
                <Textarea
                  placeholder={data.language === 'bn' ? 'ঠিকানা লিখুন' : 'Enter address'}
                  value={data.receiverAddress}
                  onChange={e => updateField('receiverAddress', e.target.value)}
                  rows={2}
                />
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <Label>{data.language === 'bn' ? 'বিষয়' : 'Subject'}</Label>
                <Input
                  placeholder={data.language === 'bn' ? 'পত্রের বিষয় লিখুন' : 'Enter letter subject'}
                  value={data.subject}
                  onChange={e => updateField('subject', e.target.value)}
                />
              </div>

              {/* Reference */}
              <div className="space-y-2">
                <Label>{data.language === 'bn' ? 'সূত্র (ঐচ্ছিক)' : 'Reference (Optional)'}</Label>
                <Input
                  placeholder={data.language === 'bn' ? 'যেমন: আপনার পত্র নং...' : 'e.g., Your letter no...'}
                  value={data.reference}
                  onChange={e => updateField('reference', e.target.value)}
                />
              </div>

              {/* Body Facts */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>{data.language === 'bn' ? 'মূল বিষয়বস্তু' : 'Body/Facts'}</Label>
                  <Button size="sm" variant="outline" onClick={() => addBullet('bodyFacts')}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {data.bodyFacts.map((fact, i) => (
                  <div key={i} className="flex gap-2">
                    <Textarea
                      placeholder={data.language === 'bn' ? 'বিষয়বস্তু লিখুন...' : 'Enter content...'}
                      value={fact}
                      onChange={e => updateBullet('bodyFacts', i, e.target.value)}
                      rows={2}
                    />
                    {data.bodyFacts.length > 1 && (
                      <Button size="icon" variant="ghost" onClick={() => removeBullet('bodyFacts', i)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>

              {/* Signatory */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{data.language === 'bn' ? 'স্বাক্ষরকারীর নাম' : 'Signatory Name'}</Label>
                  <Input
                    value={data.signatoryName}
                    onChange={e => updateField('signatoryName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{data.language === 'bn' ? 'স্বাক্ষরকারীর পদবি' : 'Signatory Designation'}</Label>
                  <Input
                    value={data.signatoryDesignation}
                    onChange={e => updateField('signatoryDesignation', e.target.value)}
                  />
                </div>
              </div>

              {/* CC List */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label>{data.language === 'bn' ? 'অনুলিপি (ঐচ্ছিক)' : 'CC List (Optional)'}</Label>
                  <Button size="sm" variant="outline" onClick={() => addBullet('ccList')}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                {data.ccList.map((cc, i) => (
                  <div key={i} className="flex gap-2">
                    <Input
                      placeholder={data.language === 'bn' ? 'অনুলিপি প্রাপক' : 'CC recipient'}
                      value={cc}
                      onChange={e => updateBullet('ccList', i, e.target.value)}
                    />
                    <Button size="icon" variant="ghost" onClick={() => removeBullet('ccList', i)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Step 3: Preview */}
        {step === 3 && (
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 bg-white" ref={previewRef}>
              <div className={`space-y-6 ${data.language === 'bn' ? 'font-bengali' : ''}`}>
                {/* Header */}
                <div className="text-center border-b-2 border-foreground pb-4">
                  <pre className="whitespace-pre-wrap font-bold text-lg">{data.officeHeader}</pre>
                </div>

                {/* Letter Number & Date */}
                <div className="flex justify-between text-sm">
                  {data.letterNumber && (
                    <span>{data.language === 'bn' ? 'স্মারক নং: ' : 'Memo No: '}{data.letterNumber}</span>
                  )}
                  <span>{data.language === 'bn' ? 'তারিখ: ' : 'Date: '}{formatDate(data.date)}</span>
                </div>

                {/* Receiver */}
                <div className="space-y-1">
                  <p className="font-semibold">{data.receiverDesignation}</p>
                  <p>{data.receiverOffice}</p>
                  {data.receiverAddress && <p className="text-sm">{data.receiverAddress}</p>}
                </div>

                {/* Subject */}
                <div>
                  <span className="font-semibold">{data.language === 'bn' ? 'বিষয়: ' : 'Subject: '}</span>
                  <span className="underline">{data.subject}</span>
                </div>

                {/* Reference */}
                {data.reference && (
                  <div className="text-sm">
                    <span className="font-semibold">{data.language === 'bn' ? 'সূত্র: ' : 'Reference: '}</span>
                    <span>{data.reference}</span>
                  </div>
                )}

                {/* Salutation */}
                <p>{data.language === 'bn' ? 'জনাব,' : 'Dear Sir/Madam,'}</p>

                {/* Body */}
                <div className="space-y-3 leading-relaxed">
                  {data.bodyFacts.filter(Boolean).map((fact, i) => (
                    <p key={i}>{data.bodyFacts.length > 1 ? `${i + 1}। ` : ''}{fact}</p>
                  ))}
                </div>

                {/* Closing */}
                <div className="mt-8">
                  <p>{data.language === 'bn' ? 'বিনীত,' : 'Yours faithfully,'}</p>
                  <div className="mt-12">
                    <p className="font-semibold">{data.signatoryName}</p>
                    <p>{data.signatoryDesignation}</p>
                  </div>
                </div>

                {/* CC */}
                {data.ccList.filter(Boolean).length > 0 && (
                  <div className="mt-8 pt-4 border-t text-sm">
                    <p className="font-semibold mb-2">{data.language === 'bn' ? 'অনুলিপি:' : 'CC:'}</p>
                    <ol className="list-decimal list-inside space-y-1">
                      {data.ccList.filter(Boolean).map((cc, i) => (
                        <li key={i}>{cc}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 max-w-3xl mx-auto">
          <Button
            variant="outline"
            onClick={() => setStep(prev => Math.max(1, prev - 1) as any)}
            disabled={step === 1}
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>

          <div className="flex gap-2">
            {step === 3 && (
              <>
                <Button variant="outline" onClick={handleCopy}>
                  <Copy className="w-4 h-4 mr-1" /> Copy
                </Button>
                <Button variant="outline" onClick={handleDownload}>
                  <Download className="w-4 h-4 mr-1" /> Download PDF
                </Button>
                <Button onClick={handleSave} disabled={saving}>
                  <Save className="w-4 h-4 mr-1" /> Save
                </Button>
              </>
            )}
            {step < 3 && (
              <Button onClick={() => setStep(prev => Math.min(3, prev + 1) as any)}>
                Next <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            )}
          </div>
        </div>
        
        {/* Related Tools */}
        <div className="mt-8 max-w-3xl mx-auto">
          <RelatedTools currentContentType="govt_letter" isBangla={data.language === 'bn'} />
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default GovernmentLetters;
