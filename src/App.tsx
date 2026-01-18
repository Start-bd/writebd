import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import Editor from "./pages/Editor";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import MyDocuments from "./pages/MyDocuments";
import BlogWriter from "./pages/tools/BlogWriter";
import EssayWriter from "./pages/tools/EssayWriter";
import AssignmentHelper from "./pages/tools/AssignmentHelper";
import ResumeStudio from "./pages/tools/ResumeStudio";
import GrammarChecker from "./pages/tools/GrammarChecker";
import GovernmentLetters from "./pages/tools/GovernmentLetters";
import StoryWriter from "./pages/tools/StoryWriter";
import EmailWriter from "./pages/tools/EmailWriter";
import SocialCaptions from "./pages/tools/SocialCaptions";
import Translator from "./pages/tools/Translator";
import ArticleWriter from "./pages/tools/ArticleWriter";
import HeadlineGenerator from "./pages/tools/HeadlineGenerator";
import MetaDescriptionTool from "./pages/tools/MetaDescriptionTool";
import BlogIdeasGenerator from "./pages/tools/BlogIdeasGenerator";
import YouTubeScriptGenerator from "./pages/tools/YouTubeScriptGenerator";
import InstagramCaptions from "./pages/tools/InstagramCaptions";
import ToolsIndex from "./pages/tools/ToolsIndex";
import Resources from "./pages/resources/Resources";
import Templates from "./pages/resources/Templates";
import Blog from "./pages/resources/Blog";
import BlogPost from "./pages/resources/BlogPost";
import WritingTips from "./pages/resources/WritingTips";
import SEOGuide from "./pages/resources/SEOGuide";
import FreelancingBD from "./pages/resources/FreelancingBD";
import About from "./pages/company/About";
import Pricing from "./pages/company/Pricing";
import Contact from "./pages/company/Contact";
import Careers from "./pages/company/Careers";
import Privacy from "./pages/legal/Privacy";
import Terms from "./pages/legal/Terms";
import Refund from "./pages/legal/Refund";
import CookiePolicy from "./pages/legal/CookiePolicy";
import AboutStartBD from "./pages/company/AboutStartBD";
import Sitemap from "./pages/Sitemap";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./pages/admin/Dashboard";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/editor" element={<Editor />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/my-documents" element={<MyDocuments />} />
              <Route path="/tools" element={<ToolsIndex />} />
              <Route path="/tools/blog-writer" element={<BlogWriter />} />
              <Route path="/tools/essay-writer" element={<EssayWriter />} />
              <Route path="/tools/assignment-helper" element={<AssignmentHelper />} />
              <Route path="/tools/cv-resume" element={<ResumeStudio />} />
              <Route path="/tools/grammar-checker" element={<GrammarChecker />} />
              <Route path="/tools/government-letters" element={<GovernmentLetters />} />
              <Route path="/tools/story-writer" element={<StoryWriter />} />
              <Route path="/tools/email-writer" element={<EmailWriter />} />
              <Route path="/tools/social-captions" element={<SocialCaptions />} />
              <Route path="/tools/translator" element={<Translator />} />
              <Route path="/tools/article-writer" element={<ArticleWriter />} />
              <Route path="/tools/headline-generator" element={<HeadlineGenerator />} />
              <Route path="/tools/meta-description" element={<MetaDescriptionTool />} />
              <Route path="/tools/blog-ideas" element={<BlogIdeasGenerator />} />
              <Route path="/tools/youtube-script" element={<YouTubeScriptGenerator />} />
              <Route path="/tools/instagram-captions" element={<InstagramCaptions />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/resources/templates" element={<Templates />} />
              <Route path="/resources/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/resources/writing-tips" element={<WritingTips />} />
              <Route path="/resources/seo-guide" element={<SEOGuide />} />
              <Route path="/resources/freelancing-bd" element={<FreelancingBD />} />
              <Route path="/about" element={<About />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/refund" element={<Refund />} />
              <Route path="/cookies" element={<CookiePolicy />} />
              <Route path="/start-bd" element={<AboutStartBD />} />
              <Route path="/sitemap" element={<Sitemap />} />
              <Route path="/admin" element={<AdminDashboard />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
