import { useState, useRef } from "react";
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
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Wand2,
  Copy,
  FileDown,
  Loader2,
  FileText,
  Trash2,
  RotateCcw,
} from "lucide-react";

const tones = [
  { value: "formal", label: "Formal", description: "Professional & polished" },
  { value: "casual", label: "Casual", description: "Relaxed & conversational" },
  { value: "friendly", label: "Friendly", description: "Warm & approachable" },
  { value: "academic", label: "Academic", description: "Scholarly & objective" },
  { value: "creative", label: "Creative", description: "Expressive & vivid" },
];

const contentTypes = [
  { value: "blog", label: "Blog Post" },
  { value: "essay", label: "Essay" },
  { value: "article", label: "Article" },
  { value: "story", label: "Story" },
  { value: "email", label: "Email" },
  { value: "social", label: "Social Post" },
  { value: "general", label: "General" },
];

const Editor = () => {
  const { toast } = useToast();
  const [prompt, setPrompt] = useState("");
  const [content, setContent] = useState("");
  const [tone, setTone] = useState("formal");
  const [contentType, setContentType] = useState("general");
  const [isGenerating, setIsGenerating] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const charCount = content.length;

  const generateContent = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Please enter a prompt",
        description: "Describe what you want to write about.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setContent("");
    abortControllerRef.current = new AbortController();

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-content`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ prompt, tone, type: contentType }),
          signal: abortControllerRef.current.signal,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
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

      toast({
        title: "Content generated!",
        description: `${wordCount} words created successfully.`,
      });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        toast({ title: "Generation cancelled" });
      } else {
        console.error("Generation error:", error);
        toast({
          title: "Generation failed",
          description: error instanceof Error ? error.message : "Please try again.",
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

  const copyToClipboard = async () => {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    toast({ title: "Copied to clipboard!" });
  };

  const exportToPDF = () => {
    if (!content) return;

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      toast({
        title: "Popup blocked",
        description: "Please allow popups to export PDF.",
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
              font-family: 'Georgia', serif;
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
            <p class="meta">${new Date().toLocaleDateString()} | ${wordCount} words</p>
          </div>
          <div>${content.replace(/\n/g, "<br>")}</div>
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
      <Header />

      <main className="flex-1 pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Page Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              AI Writing <span className="gradient-text">Editor</span>
            </h1>
            <p className="text-muted-foreground">
              Describe what you want to write, and let AI create it for you.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Input Panel */}
            <div className="space-y-4">
              <div className="p-6 rounded-xl bg-card border border-border">
                <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Your Prompt
                </h2>

                <Textarea
                  placeholder="Describe what you want to write... e.g., 'Write a blog post about the benefits of learning programming in Bangladesh' or 'বাংলাদেশের প্রযুক্তি খাত নিয়ে একটি প্রবন্ধ লিখুন'"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[150px] resize-none mb-4"
                />

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">
                      Tone
                    </label>
                    <Select value={tone} onValueChange={setTone}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {tones.map((t) => (
                          <SelectItem key={t.value} value={t.value}>
                            <div className="flex flex-col">
                              <span>{t.label}</span>
                              <span className="text-xs text-muted-foreground">
                                {t.description}
                              </span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-2 block">
                      Content Type
                    </label>
                    <Select value={contentType} onValueChange={setContentType}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {contentTypes.map((ct) => (
                          <SelectItem key={ct.value} value={ct.value}>
                            {ct.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {isGenerating ? (
                  <Button
                    variant="destructive"
                    className="w-full"
                    onClick={stopGeneration}
                  >
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Stop Generating
                  </Button>
                ) : (
                  <Button
                    variant="hero"
                    className="w-full"
                    onClick={generateContent}
                    disabled={!prompt.trim()}
                  >
                    <Wand2 className="w-4 h-4 mr-2" />
                    Generate Content
                  </Button>
                )}
              </div>
            </div>

            {/* Output Panel */}
            <div className="space-y-4">
              <div className="p-6 rounded-xl bg-card border border-border h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-lg">Generated Content</h2>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{wordCount} words</span>
                    <span className="text-border">|</span>
                    <span>{charCount} chars</span>
                  </div>
                </div>

                <Textarea
                  placeholder="Your AI-generated content will appear here..."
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
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={exportToPDF}
                    disabled={!content}
                  >
                    <FileDown className="w-4 h-4 mr-2" />
                    Export PDF
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => generateContent()}
                    disabled={!prompt.trim() || isGenerating}
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Regenerate
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearContent}
                    disabled={!content && !prompt}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Editor;
