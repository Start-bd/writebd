import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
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
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { QuotaDisplay } from "@/components/QuotaDisplay";
import RelatedTools from "@/components/RelatedTools";
import {
  Wand2,
  Copy,
  FileDown,
  Loader2,
  FileText,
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

const contentTypes = [
  { value: "blog", label: "Blog Post", labelBn: "ব্লগ পোস্ট" },
  { value: "essay", label: "Essay", labelBn: "প্রবন্ধ" },
  { value: "article", label: "Article", labelBn: "আর্টিকেল" },
  { value: "story", label: "Story", labelBn: "গল্প" },
  { value: "email", label: "Email", labelBn: "ইমেইল" },
  { value: "social", label: "Social Post", labelBn: "সোশ্যাল পোস্ট" },
  { value: "general", label: "General", labelBn: "সাধারণ" },
];

const languages = [
  { value: "en", label: "English" },
  { value: "bn", label: "বাংলা" },
];

const Editor = () => {
  const { toast } = useToast();
  const { session } = useAuth();
  const { remaining, refresh: refreshQuota } = useQuota();
  const [prompt, setPrompt] = useState("");
  const [content, setContent] = useState("");
  const [tone, setTone] = useState("formal");
  const [contentType, setContentType] = useState("general");
  const [language, setLanguage] = useState("en");
  const [isGenerating, setIsGenerating] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [creditsExhausted, setCreditsExhausted] = useState(false);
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
    abortControllerRef.current = new AbortController();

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
            // Incomplete JSON, will be handled in next chunk
          }
        }
      }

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
          <title>WriteBD Export</title>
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
            .header .brand {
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
            <div class="brand">WriteBD</div>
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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>AI Writing Editor - Free Content Generator | WriteBD</title>
        <meta name="description" content="Create professional blog posts, essays, articles, and more with our free AI writing editor. Generate content in Bangla and English with customizable tones." />
        <meta name="keywords" content="AI editor, content generator, blog writer, essay writer, AI writing tool, Bangla content, English content, WriteBD, Bangladesh" />
        <link rel="canonical" href="https://writebd.com/editor" />
        
        <meta property="og:title" content="AI Writing Editor - Free Content Generator | WriteBD" />
        <meta property="og:description" content="Create professional content with our free AI writing editor. Generate blogs, essays, articles in Bangla and English." />
        <meta property="og:url" content="https://writebd.com/editor" />
        <meta property="og:type" content="website" />
      </Helmet>
      
      <Header />

      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {isBangla ? "AI লেখার" : "AI Writing"} <span className="gradient-text">{isBangla ? "এডিটর" : "Editor"}</span>
            </h1>
            <p className="text-muted-foreground">
              {isBangla 
                ? "আপনি কী লিখতে চান তা বর্ণনা করুন, AI আপনার জন্য তৈরি করবে।" 
                : "Describe what you want to write, and let AI create it for you."}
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
                    <FileText className="w-5 h-5 text-primary" />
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
                  placeholder={isBangla 
                    ? "আপনি কী লিখতে চান তা বর্ণনা করুন... যেমন: 'বাংলাদেশে প্রোগ্রামিং শেখার সুবিধা নিয়ে একটি ব্লগ পোস্ট লিখুন'" 
                    : "Describe what you want to write... e.g., 'Write a blog post about the benefits of learning programming in Bangladesh'"}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[150px] resize-none mb-4"
                />

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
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

                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">
                      {isBangla ? "কন্টেন্ট টাইপ" : "Content Type"}
                    </label>
                    <Select value={contentType} onValueChange={setContentType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {contentTypes.map((ct) => (
                          <SelectItem key={ct.value} value={ct.value}>
                            {isBangla ? ct.labelBn : ct.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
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
          
          {/* Related Tools */}
          <RelatedTools currentContentType={contentType} isBangla={isBangla} />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Editor;
