import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Editor from "./pages/Editor";
import BlogWriter from "./pages/tools/BlogWriter";
import EssayWriter from "./pages/tools/EssayWriter";
import AssignmentHelper from "./pages/tools/AssignmentHelper";
import CVResume from "./pages/tools/CVResume";
import GrammarChecker from "./pages/tools/GrammarChecker";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/tools/blog-writer" element={<BlogWriter />} />
          <Route path="/tools/essay-writer" element={<EssayWriter />} />
          <Route path="/tools/assignment-helper" element={<AssignmentHelper />} />
          <Route path="/tools/cv-resume" element={<CVResume />} />
          <Route path="/tools/grammar-checker" element={<GrammarChecker />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
