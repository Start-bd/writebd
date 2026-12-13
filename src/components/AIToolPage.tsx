import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useQuota } from "@/hooks/useQuota";
import { useToolAnalytics } from "@/hooks/useToolAnalytics";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { QuotaDisplay } from "@/components/QuotaDisplay";
import MetaTags from "@/components/SEO/MetaTags";
import { ToolStructuredData, BreadcrumbStructuredData } from "@/components/SEO/StructuredData";
import RelatedTools from "@/components/RelatedTools";
import { Link } from "react-router-dom";
import {
  Wand2,
  Copy,
  FileDown,
  Loader2,
  Trash2,
  RotateCcw,
  Languages,
} from "lucide-react";

const tones = [
  { value: "formal", label: "Formal", labelBn: "ফর্মাল", description: "Professional & polished", descriptionBn: "পেশাদার ও পরিমার্জিত" },
  { value: "casual", label: "Casual", labelBn: "ক্যাজুয়াল", description: "Relaxed & conversational", descriptionBn: "স্বাভাবিক ও কথোপকথনমূলক" },
  { value: "friendly", label: "Friendly", labelBn: "বন্ধুত্বপূর্ণ", description: "Warm & approachable", descriptionBn: "উষ্ণ ও সহজগম্য" },
  { value: "academic", label: "Academic", labelBn: "একাডেমিক", description: "Scholarly & objective", descriptionBn: "পাণ্ডিত্যপূর্ণ ও বস্তুনিষ্ঠ" },
  { value: "creative", label: "Creative", labelBn: "সৃজনশীল", description: "Expressive & vivid", descriptionBn: "অভিব্যক্তিপূর্ণ ও প্রাণবন্ত" },
];

const languages = [
  { value: "en", label: "English", labelBn: "ইংরেজি" },
  { value: "bn", label: "বাংলা", labelBn: "বাংলা" },
];

interface AIToolPageProps {
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  placeholder: string;
  placeholderBn: string;
  contentType: string;
  icon: React.ReactNode;
  tips?: { en: string[]; bn: string[] };
  keywords?: string;
  toolUrl?: string;
}

const AIToolPage = ({
  title,
  titleBn,
  description,
  descriptionBn,
  placeholder,
  placeholderBn,
  contentType,
  icon,
  tips,
  keywords,
  toolUrl,
}: AIToolPageProps) => {
  const { toast } = useToast();
  const { user, session } = useAuth();
  const { remaining, refresh: refreshQuota } = useQuota();
  const { trackToolUsage } = useToolAnalytics();
  const [prompt, setPrompt] = useState("");
  const [content, setContent] = useState("");
  const [tone, setTone] = useState("formal");
  const [language, setLanguage] = useState("en");
  const [isGenerating, setIsGenerating] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [creditsExhausted, setCreditsExhausted] = useState(false);
  const currentPromptRef = useRef("");
  const abortControllerRef = useRef<AbortController | null>(null);

  const isBangla = language === "bn";
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  const generateContent = async () => {
    if (!prompt.trim()) {
      toast({
        title: isBangla ? "প্রম্পট লিখুন" : "Please enter a prompt",
        description: isBangla ? "আপনি কী লিখতে চান তা বর্ণনা করুন।" : "Describe what you want to write about.",
        variant: "destructive",
      });
      return;
    }

    if (remaining <= 0) {
      setQuotaExceeded(true);
      toast({
        title: isBangla ? "দৈনিক সীমা শেষ" : "Daily limit reached",
        description: isBangla ? "আজ আপনার ফ্রি জেনারেশন শেষ হয়েছে।" : "You've used all free generations today.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setContent("");
    currentPromptRef.current = prompt;
    abortControllerRef.current = new AbortController();
    
    // Track tool usage for analytics
    trackToolUsage(contentType, language, tone);

    const languageInstruction = isBangla 
      ? "Please respond entirely in Bengali (বাংলা). Use proper Bengali script and grammar."
      : "Please respond in English.";

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    
    if (session?.access_token) {
      headers.Authorization = `Bearer ${session.access_token}`;
    } else {
      headers.Authorization = `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`;
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-content`,
        {
          method: "POST",
          headers,
          body: JSON.stringify({ 
            prompt: `${languageInstruction}\n\n${prompt}`, 
            tone, 
            type: contentType 
          }),
          signal: abortControllerRef.current.signal,
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 402 || errorData.quotaExceeded) {
          setQuotaExceeded(true);
          setCreditsExhausted(response.status === 402);
          refreshQuota();
          throw new Error(
            response.status === 402
              ? (isBangla ? "AI ক্রেডিট শেষ হয়ে গেছে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।" : "AI credits are currently exhausted. Please try again later.")
              : (isBangla ? errorData.errorBn : errorData.error)
          );
        }
        throw new Error(errorData.error || "Failed to generate content");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        let newlineIndex;
        while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, newlineIndex).trim();
          buffer = buffer.slice(newlineIndex + 1);

          if (!line || line.startsWith(":")) continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") continue;

          try {
            const parsed = JSON.parse(jsonStr);
            const deltaContent = parsed.choices?.[0]?.delta?.content;
            if (deltaContent) {
              setContent((prev) => prev + deltaContent);
            }
          } catch {
            // Incomplete JSON
          }
        }
      }

      // History is recorded server-side by the edge function for logged-in users.


      refreshQuota();
      toast({
        title: isBangla ? "কন্টেন্ট তৈরি হয়েছে!" : "Content generated!",
        description: isBangla ? `${wordCount} শব্দ সফলভাবে তৈরি হয়েছে।` : `${wordCount} words created successfully.`,
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        toast({ title: isBangla ? "জেনারেশন বাতিল করা হয়েছে" : "Generation cancelled" });
      } else {
        console.error("Generation error:", error);
        toast({
          title: isBangla ? "জেনারেশন ব্যর্থ হয়েছে" : "Generation failed",
          description: error instanceof Error ? error.message : (isBangla ? "আবার চেষ্টা করুন।" : "Please try again."),
          variant: "destructive",
        });
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const stopGeneration = () => {
    abortControllerRef.current?.abort();
  };

  const escapeHtml = (text: string): string => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  };

  const copyToClipboard = async () => {
    if (!content) return;
    
    try {
      await navigator.clipboard.writeText(content);
      toast({
        title: isBangla ? "কপি হয়েছে!" : "Copied!",
        description: isBangla ? "কন্টেন্ট ক্লিপবোর্ডে কপি করা হয়েছে।" : "Content has been copied to clipboard.",
      });
    } catch (err) {
      toast({
        title: isBangla ? "কপি ব্যর্থ" : "Copy failed",
        description: isBangla ? "অনুগ্রহ করে ম্যানুয়ালি কপি করুন।" : "Please copy manually.",
        variant: "destructive",
      });
    }
  };

  const exportToPDF = () => {
    if (!content) return;

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      toast({
        title: isBangla ? "পপআপ ব্লক করা হয়েছে" : "Popup blocked",
        description: isBangla ? "PDF এক্সপোর্ট করতে পপআপ অনুমতি দিন।" : "Please allow popups to export PDF.",
        variant: "destructive",
      });
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>WriteBD - ${title}</title>
          <style>
            body {
              font-family: ${isBangla ? "'Noto Sans Bengali', 'Kalpurush'" : "'Georgia'"}, serif;
              max-width: 800px;
              margin: 40px auto;
              padding: 20px;
              line-height: 1.8;
              color: #333;
            }
            h1, h2, h3 { margin-top: 1.5em; }
            p { margin-bottom: 1em; }
            .header {
              text-align: center;
              margin-bottom: 40px;
              padding-bottom: 20px;
              border-bottom: 2px solid #234CE3;
            }
            .header h1 {
              color: #234CE3;
              margin: 0;
            }
            .meta {
              color: #666;
              font-size: 14px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>WriteBD</h1>
            <p class="meta">${new Date().toLocaleDateString()} | ${wordCount} ${isBangla ? "শব্দ" : "words"}</p>
          </div>
          <div>${escapeHtml(content).replace(/\n/g, "<br>")}</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const clearContent = () => {
    setContent("");
    setPrompt("");
  };

  const currentUrl = toolUrl || `/tools/${contentType.replace(/_/g, '-')}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* SEO Meta Tags */}
      <MetaTags
        title={title}
        titleBn={titleBn}
        description={description}
        descriptionBn={descriptionBn}
        keywords={keywords || `${title}, AI writing tool, ${contentType}, WriteBD, Bangladesh`}
        canonical={currentUrl}
        language={isBangla ? "bn" : "en"}
      />
      <ToolStructuredData
        name={title}
        description={description}
        url={currentUrl}
        applicationCategory={`AI ${title}`}
      />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: "/" },
          { name: "Tools", url: "/tools" },
          { name: title, url: currentUrl },
        ]}
      />

      <Header />

      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <nav aria-label={isBangla ? "ব্রেডক্রাম্ব" : "Breadcrumb"} className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  {isBangla ? "হোম" : "Home"}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to="/tools" className="hover:text-primary transition-colors">
                  {isBangla ? "টুলস" : "Tools"}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-foreground" aria-current="page">
                {isBangla ? titleBn : title}
              </li>
            </ol>
          </nav>

          {/* Page Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-4">
              {icon}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {isBangla ? titleBn : title} <span className="gradient-text">{isBangla ? "টুল" : "Tool"}</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {isBangla ? descriptionBn : description}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Input Panel */}
            <div className="space-y-4">
              {/* Quota Display */}
              <QuotaDisplay isBangla={isBangla} onQuotaExceeded={() => setQuotaExceeded(true)} />

              <div className="p-6 rounded-xl bg-card border border-border">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-lg flex items-center gap-2">
                    {icon}
                    {isBangla ? "আপনার প্রম্পট" : "Your Prompt"}
                  </h2>
                  
                  {/* Language Selector */}
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="w-[130px]">
                      <Languages className="w-4 h-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.value} value={lang.value}>
                          {lang.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Textarea
                  placeholder={isBangla ? placeholderBn : placeholder}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[150px] resize-none mb-4"
                />

                <div className="mb-4">
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">
                    {isBangla ? "টোন" : "Tone"}
                  </label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {tones.map((t) => (
                        <SelectItem key={t.value} value={t.value}>
                          <div className="flex flex-col">
                            <span>{isBangla ? t.labelBn : t.label}</span>
                            <span className="text-xs text-muted-foreground">
                              {isBangla ? t.descriptionBn : t.description}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Credits Exhausted Banner */}
                {creditsExhausted && (
                  <div className="mb-4 p-4 rounded-lg border border-destructive/30 bg-destructive/5 text-center">
                    <p className="text-sm font-medium text-destructive">
                      {isBangla ? "⚠️ AI ক্রেডিট সাময়িকভাবে শেষ হয়ে গেছে" : "⚠️ AI credits temporarily exhausted"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {isBangla 
                        ? "আমাদের সার্ভার ক্রেডিট রিফিল হচ্ছে। অনুগ্রহ করে কিছুক্ষণ পরে আবার চেষ্টা করুন।" 
                        : "Our server credits are being refilled. Please try again in a little while."}
                    </p>
                  </div>
                )}

                {isGenerating ? (
                  <Button
                    variant="destructive"
                    className="w-full"
                    onClick={stopGeneration}
                  >
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    {isBangla ? "থামান" : "Stop Generating"}
                  </Button>
                ) : (
                  <Button
                    variant="hero"
                    className="w-full"
                    onClick={generateContent}
                    disabled={!prompt.trim() || quotaExceeded || creditsExhausted}
                  >
                    <Wand2 className="w-4 h-4 mr-2" />
                    {creditsExhausted 
                      ? (isBangla ? "সাময়িকভাবে অনুপলব্ধ" : "Temporarily Unavailable")
                      : (isBangla ? "কন্টেন্ট তৈরি করুন" : "Generate Content")}
                  </Button>
                )}

                {/* Tips Section */}
                {tips && (
                  <div className="mt-4 p-4 rounded-lg bg-muted/50">
                    <h3 className="text-sm font-medium mb-2">{isBangla ? "টিপস:" : "Tips:"}</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {(isBangla ? tips.bn : tips.en).map((tip, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-primary">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Output Panel */}
            <div className="space-y-4">
              <div className="p-6 rounded-xl bg-card border border-border h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-lg">
                    {isBangla ? "তৈরি করা কন্টেন্ট" : "Generated Content"}
                  </h2>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{wordCount} {isBangla ? "শব্দ" : "words"}</span>
                    <span className="text-border">|</span>
                    <span>{charCount} {isBangla ? "অক্ষর" : "chars"}</span>
                  </div>
                </div>

                <Textarea
                  placeholder={isBangla ? "আপনার AI-তৈরি কন্টেন্ট এখানে দেখা যাবে..." : "Your AI-generated content will appear here..."}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="flex-1 min-h-[300px] resize-none mb-4 font-serif text-base leading-relaxed"
                />

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    disabled={!content}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    {isBangla ? "কপি" : "Copy"}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={exportToPDF}
                    disabled={!content}
                  >
                    <FileDown className="w-4 h-4 mr-2" />
                    {isBangla ? "PDF এক্সপোর্ট" : "Export PDF"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => generateContent()}
                    disabled={!prompt.trim() || isGenerating}
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    {isBangla ? "পুনরায় তৈরি" : "Regenerate"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearContent}
                    disabled={!content && !prompt}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    {isBangla ? "মুছুন" : "Clear"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Related Tools Section */}
          <RelatedTools currentContentType={contentType} isBangla={isBangla} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AIToolPage;
