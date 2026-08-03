'use client';

import { useState } from 'react';
import {
  FileText, Upload, Search, Download, FileCheck, FileSignature,
  QrCode, History, ShieldCheck, File, Image as ImageIcon, FileType,
  Filter, ChevronRight, Eye, Trash2, Tag,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const CATEGORIES = ['All', 'Certificates', 'Government Orders', 'Circulars', 'Policies', 'Notices', 'Reports'];

const DOCUMENTS = [
  { id: 'DOC-001', name: 'Annual Budget 2026-27.pdf', category: 'Reports', type: 'pdf', size: '2.4 MB', date: '2026-07-15', uploadedBy: 'Accountant', version: 'v2', verified: true },
  { id: 'DOC-002', name: 'Gram Sabha Resolution - Q2.docx', category: 'Notices', type: 'word', size: '180 KB', date: '2026-05-12', uploadedBy: 'Secretary', version: 'v1', verified: true },
  { id: 'DOC-003', name: 'PMAY-G Beneficiary List.xlsx', category: 'Reports', type: 'excel', size: '540 KB', date: '2026-07-01', uploadedBy: 'DEO', version: 'v3', verified: true },
  { id: 'DOC-004', name: 'Property Tax Circular 2026.pdf', category: 'Circulars', type: 'pdf', size: '320 KB', date: '2026-06-20', uploadedBy: 'Secretary', version: 'v1', verified: true },
  { id: 'DOC-005', name: 'Water Tank Inauguration Photos.zip', category: 'Notices', type: 'image', size: '12.5 MB', date: '2026-07-22', uploadedBy: 'DEO', version: 'v1', verified: false },
  { id: 'DOC-006', name: 'Government Order - MNREGA Allocation.pdf', category: 'Government Orders', type: 'pdf', size: '450 KB', date: '2026-04-10', uploadedBy: 'Secretary', version: 'v1', verified: true },
  { id: 'DOC-007', name: 'Village Development Policy.pdf', category: 'Policies', type: 'pdf', size: '1.2 MB', date: '2026-03-15', uploadedBy: 'Sarpanch', version: 'v2', verified: true },
  { id: 'DOC-008', name: 'Birth Certificate - Harpreet.pdf', category: 'Certificates', type: 'pdf', size: '95 KB', date: '2025-11-15', uploadedBy: 'Citizen', version: 'v1', verified: true },
];

const TYPE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  pdf: FileText, word: File, excel: FileType, image: ImageIcon,
};

const TYPE_COLORS: Record<string, string> = {
  pdf: 'bg-destructive/10 text-destructive',
  word: 'bg-blue-500/10 text-blue-500',
  excel: 'bg-success/10 text-success',
  image: 'bg-accent/10 text-accent',
};

export default function DocumentsPage() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [showUpload, setShowUpload] = useState(false);

  const filtered = DOCUMENTS.filter((d) => {
    const matchCat = category === 'All' || d.category === category;
    const matchQuery = d.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Document Management"
        subtitle="Upload, organize, verify and download official documents"
        icon={FileText}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Documents' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <DocStat icon={FileText} label="Total Documents" value="248" />
          <DocStat icon={ShieldCheck} label="QR Verified" value="192" />
          <DocStat icon={FileSignature} label="Digitally Signed" value="86" />
          <DocStat icon={History} label="Version History" value="34" />
        </div>

        {/* Upload area */}
        <Card className="mt-6">
          <CardContent className="p-5">
            {!showUpload ? (
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Upload a new document</p>
                  <p className="text-xs text-muted-foreground">PDF, Word, Excel, images — max 25 MB per file</p>
                </div>
                <Button onClick={() => setShowUpload(true)}><Upload className="mr-2 h-4 w-4" /> Upload</Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-lg border-2 border-dashed border-border p-8 text-center">
                  <Upload className="mx-auto h-10 w-10 text-muted-foreground" />
                  <p className="mt-2 text-sm font-medium">Drag & drop files here</p>
                  <p className="text-xs text-muted-foreground">or click to browse · PDF, DOCX, XLSX, JPG, PNG</p>
                  <Input type="file" multiple className="mx-auto mt-3 max-w-xs" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Category</label>
                    <select className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      {CATEGORIES.slice(1).map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Tags</label>
                    <Input placeholder="e.g. budget, 2026, Q3" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => { toast.success('Document uploaded successfully!'); setShowUpload(false); }}>Save Document</Button>
                  <Button variant="outline" onClick={() => setShowUpload(false)}>Cancel</Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Search + filters */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search documents..." value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                  category === c ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/70'
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Document list */}
        <div className="mt-4 space-y-3">
          {filtered.map((d) => {
            const Icon = TYPE_ICONS[d.type] || File;
            return (
              <Card key={d.id} className="transition-all hover:shadow-sm">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-lg', TYPE_COLORS[d.type])}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-semibold">{d.name}</p>
                      {d.verified && (
                        <Badge variant="outline" className="bg-success/10 text-success text-xs">
                          <ShieldCheck className="mr-1 h-3 w-3" /> Verified
                        </Badge>
                      )}
                      <Badge variant="secondary" className="text-xs">{d.version}</Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {d.category} · {d.size} · {d.date} · by {d.uploadedBy}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.info('QR code generated')} aria-label="QR verify">
                      <QrCode className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.info('Previewing document')} aria-label="Preview">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => toast.success('Download started')} aria-label="Download">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center text-muted-foreground">No documents found.</div>
        )}

        {/* QR verification info */}
        <Card className="mt-8">
          <CardHeader><CardTitle className="text-base">QR Verification & Digital Signatures</CardTitle></CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
              <QrCode className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-semibold">QR Code Verification</p>
                <p className="mt-1 text-xs text-muted-foreground">Every official document carries a unique QR code. Scan it with any QR reader to verify authenticity, issue date, and signing authority.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg bg-muted p-4">
              <FileSignature className="mt-0.5 h-6 w-6 shrink-0 text-primary" />
              <div>
                <p className="text-sm font-semibold">Digital Signature Support</p>
                <p className="mt-1 text-xs text-muted-foreground">Documents are signed using Aadhaar-based eSign. Each signed document is legally valid under the IT Act, 2000.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DocStat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <Card><CardContent className="p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
      <p className="mt-3 text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </CardContent></Card>
  );
}
