'use client';

import { useState } from 'react';
import {
  Landmark, Home, Wheat, HeartPulse, Users, PiggyBank, Heart,
  GraduationCap, BadgeCheck, CheckCircle2, FileText, Calendar,
  IndianRupee, ArrowLeft, Search, Sparkles, TrendingUp,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '@/components/ui/accordion';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { SCHEMES } from '@/lib/data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

export default function SchemesPage() {
  const [selected, setSelected] = useState<typeof SCHEMES[number] | null>(null);
  const [query, setQuery] = useState('');

  const filtered = SCHEMES.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.short.toLowerCase().includes(query.toLowerCase())
  );

  if (selected) return <SchemeDetail scheme={selected} onBack={() => setSelected(null)} />;

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Government Schemes"
        subtitle="Central & State welfare schemes available for citizens"
        icon={Landmark}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Schemes' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search schemes by name or short code..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-md border border-input bg-background py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <Card key={s.id} className="flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-md">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{s.short}</Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3.5 w-3.5" /> {s.beneficiaries}
                  </span>
                </div>
                <CardTitle className="mt-2 text-base leading-tight">{s.name}</CardTitle>
                <CardDescription className="text-xs">{s.ministry}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    <p className="text-muted-foreground">{s.benefits}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="gap-2">
                <Button className="flex-1" onClick={() => setSelected(s)}>View Details</Button>
                <Button variant="outline" onClick={() => toast.success('Redirecting to application...')}>Apply</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function SchemeDetail({ scheme, onBack }: { scheme: typeof SCHEMES[number]; onBack: () => void }) {
  const [applied, setApplied] = useState(false);

  return (
    <div className="animate-fade-in">
      <PageHero
        title={scheme.name}
        subtitle={scheme.ministry}
        icon={Landmark}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Schemes', href: '/schemes' }, { label: scheme.short }]}
      />
      <div className="mx-auto max-w-4xl px-4 py-8">
        <button onClick={onBack} className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to schemes
        </button>

        {applied ? (
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-4 text-xl font-bold">Application Submitted!</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Your application for {scheme.name} has been received. Application ID:{' '}
                <span className="font-mono font-semibold">SCH-2026-{Math.floor(1000 + Math.random() * 9000)}</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Track the status from your citizen dashboard.</p>
              <Button className="mt-6" onClick={onBack}>Back to Schemes</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <Card>
                <CardHeader><CardTitle className="text-base">Overview</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <InfoRow icon={IndianRupee} label="Benefits" value={scheme.benefits} />
                  <InfoRow icon={BadgeCheck} label="Eligibility" value={scheme.eligibility} />
                  <InfoRow icon={Calendar} label="Deadline" value={scheme.deadline} />
                  <InfoRow icon={Users} label="Beneficiaries Enrolled" value={`${scheme.beneficiaries} citizens`} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-base">Documents Required</CardTitle></CardHeader>
                <CardContent>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {scheme.documents.map((d, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-base">Application Process</CardTitle></CardHeader>
                <CardContent>
                  <ol className="space-y-3">
                    {[
                      'Check eligibility and gather required documents',
                      'Click "Apply Online" and fill the application form',
                      'Upload documents (Aadhaar, income proof, etc.)',
                      'Submit and note your application tracking ID',
                      'Track status online or via SMS notifications',
                    ].map((step, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                          {i + 1}
                        </span>
                        <p className="pt-0.5 text-sm text-muted-foreground">{step}</p>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="text-base">Frequently Asked Questions</CardTitle></CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="space-y-2">
                    <AccordionItem value="q1" className="border border-border px-3">
                      <AccordionTrigger className="text-sm hover:no-underline">How will I receive the benefit?</AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">Benefits are transferred directly to your registered bank account via DBT (Direct Benefit Transfer).</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="q2" className="border border-border px-3">
                      <AccordionTrigger className="text-sm hover:no-underline">What if my application is rejected?</AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">You will be notified with the reason. You can re-apply after addressing the deficiency.</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="q3" className="border border-border px-3">
                      <AccordionTrigger className="text-sm hover:no-underline">Can I apply offline?</AccordionTrigger>
                      <AccordionContent className="text-sm text-muted-foreground">Yes, visit the Panchayat office with the required documents during working hours.</AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card className="sticky top-24">
                <CardHeader><CardTitle className="text-base">Apply Now</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                  <div className="rounded-lg bg-muted p-3 text-center">
                    <p className="text-xs text-muted-foreground">Beneficiaries</p>
                    <p className="text-2xl font-bold">{scheme.beneficiaries}</p>
                    <p className="flex items-center justify-center gap-1 text-xs text-success">
                      <TrendingUp className="h-3 w-3" /> +12% this year
                    </p>
                  </div>
                  <Button className="w-full" size="lg" onClick={() => setApplied(true)}>
                    <Sparkles className="mr-2 h-4 w-4" /> Apply Online
                  </Button>
                  <Button variant="outline" className="w-full" onClick={() => toast.info('Download form template')}>
                    <FileText className="mr-2 h-4 w-4" /> Download Form
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    Need help? Ask the AI Assistant.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="text-sm">{value}</p>
      </div>
    </div>
  );
}
