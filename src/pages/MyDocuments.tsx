import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/hooks/useAuth';
import NoIndex from '@/components/SEO/NoIndex';
import { useDocuments, Document } from '@/hooks/useDocuments';
import { FileUser, FileText, Folder, Search, Trash2, Copy, Download, Edit, Plus } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const MyDocuments = () => {
  const { user, loading: authLoading } = useAuth();
  const { documents, loading, deleteDocument, duplicateDocument, getLatestExportUrl } = useDocuments();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterLanguage, setFilterLanguage] = useState<string>('all');

  // Redirect to auth if not logged in
  if (!authLoading && !user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-8 pt-24 text-center">
          <Folder className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">My Documents</h1>
          <p className="text-muted-foreground mb-6">Please login to view your saved documents</p>
          <Button asChild>
            <Link to="/auth">Login / Sign Up</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || doc.doc_type === filterType;
    const matchesLanguage = filterLanguage === 'all' || doc.language === filterLanguage;
    return matchesSearch && matchesType && matchesLanguage;
  });

  const handleDownload = async (doc: Document) => {
    const url = await getLatestExportUrl(doc.id);
    if (url) {
      window.open(url, '_blank');
    }
  };

  const handleEdit = (doc: Document) => {
    if (doc.doc_type === 'resume') {
      navigate('/tools/cv-resume', { state: { documentId: doc.id } });
    } else {
      navigate('/tools/government-letters', { state: { documentId: doc.id } });
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <NoIndex title="My Documents | WriteBD" />
      <Header />
      
      <main className="container mx-auto px-4 py-8 pt-24">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Folder className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">My Documents</h1>
              <p className="text-muted-foreground">আমার ডকুমেন্টস</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button asChild variant="outline">
              <Link to="/tools/cv-resume"><Plus className="w-4 h-4 mr-1" /> New Resume</Link>
            </Button>
            <Button asChild>
              <Link to="/tools/government-letters"><Plus className="w-4 h-4 mr-1" /> New Letter</Link>
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search documents..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="resume">Resumes</SelectItem>
              <SelectItem value="govt_letter">Letters</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterLanguage} onValueChange={setFilterLanguage}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Languages</SelectItem>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="bn">বাংলা</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Documents Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <Card key={i} className="p-4 animate-pulse">
                <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                <div className="h-4 bg-muted rounded w-1/2" />
              </Card>
            ))}
          </div>
        ) : filteredDocs.length === 0 ? (
          <Card className="p-12 text-center">
            <Folder className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No documents found</h3>
            <p className="text-muted-foreground mb-6">
              {documents.length === 0
                ? "You haven't created any documents yet"
                : "No documents match your filters"}
            </p>
            <div className="flex justify-center gap-2">
              <Button asChild variant="outline">
                <Link to="/tools/cv-resume">Create Resume</Link>
              </Button>
              <Button asChild>
                <Link to="/tools/government-letters">Create Letter</Link>
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDocs.map(doc => (
              <Card key={doc.id} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${doc.doc_type === 'resume' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
                    {doc.doc_type === 'resume' ? <FileUser className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{doc.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="capitalize">{doc.doc_type === 'govt_letter' ? 'Letter' : doc.doc_type}</span>
                      <span>•</span>
                      <span>{doc.language === 'bn' ? 'বাংলা' : 'English'}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Updated {formatDate(doc.updated_at)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mt-4 pt-3 border-t">
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(doc)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => duplicateDocument(doc.id)}>
                    <Copy className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => handleDownload(doc)}>
                    <Download className="w-4 h-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Document</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{doc.title}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deleteDocument(doc.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default MyDocuments;
