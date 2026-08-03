'use client';

import { useState } from 'react';
import {
  FileText, Baby, Skull, Wallet, Home, Heart, Users, BadgeCheck,
  PiggyBank, Droplet, Zap, Lamp, Route, Waves, Trash, TreePine,
  Building, GraduationCap, Lightbulb, Search, CheckCircle2,
  Upload, Clock, IndianRupee, ArrowLeft,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { SERVICES, type ServiceCategory } from '@/lib/data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  baby: Baby, skull: Skull, wallet: Wallet, home: Home, heart: Heart, users: Users,
  'badge-check': BadgeCheck, 'piggy-bank': PiggyBank, droplet: Droplet, zap: Zap,
  lamp: Lamp, road: Route, waves: Waves, trash: Trash, 'tree-pine': TreePine,
  building: Building, 'graduation-cap': GraduationCap, lightbulb: Lightbulb,
};

const CATEGORIES: { id: ServiceCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'certificate', label: 'Certificates' },
  { id: 'utility', label: 'Utility' },
  { id: 'complaint', label: 'Complaints' },
  { id: 'request', label: 'Requests' },
];

export default function ServicesPage() {
  const [category, setCategory] = useState<ServiceCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<typeof SERVICES[number] | null>(null);

  const filtered = SERVICES.filter((s) => {
    const matchCat = category === 'all' || s.category === category;
    const matchQuery = s.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Citizen Services"
        subtitle="Apply for certificates, utilities, and register complaints online"
        icon={FileText}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Citizen Services' }]}
      />

      <div className="mx-auto max-w-7xl px-4 py-8">
        {!selected ? (
          <>
            {/* Search + Filters */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search services..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCategory(c.id)}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
                      category === c.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/70'
                    )}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((s) => {
                const Icon = ICONS[s.icon] || FileText;
                return (
                  <Card key={s.id} className="flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-md">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Icon className="h-5 w-5" />
                        </div>
                        <Badge variant="outline" className="capitalize">{s.category}</Badge>
                      </div>
                      <CardTitle className="mt-3 text-base">{s.name}</CardTitle>
                      <CardDescription className="text-sm">{s.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> {s.days} days
                        </span>
                        <span className="flex items-center gap-1">
                          <IndianRupee className="h-3.5 w-3.5" /> {s.fee === 0 ? 'Free' : s.fee}
                        </span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full" onClick={() => setSelected(s)}>
                        Apply Now
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>

            {filtered.length === 0 && (
              <div className="py-16 text-center text-muted-foreground">
                No services found. Try a different search or category.
              </div>
            )}
          </>
        ) : (
          <ApplicationForm service={selected} onBack={() => setSelected(null)} />
        )}
      </div>
    </div>
  );
}

function ApplicationForm({ service, onBack }: { service: typeof SERVICES[number]; onBack: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const Icon = ICONS[service.icon] || FileText;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Application submitted successfully!');
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg">
        <Card className="text-center">
          <CardContent className="p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="mt-4 text-xl font-bold">Application Submitted!</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Your application for <span className="font-semibold text-foreground">{service.name}</span> has been received.
            </p>
            <div className="mt-4 rounded-lg bg-muted p-4 text-left">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Application ID</span>
                <span className="font-mono font-semibold">APP-2026-{Math.floor(1000 + Math.random() * 9000)}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span className="text-muted-foreground">Expected Delivery</span>
                <span className="font-semibold">{service.days} working days</span>
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span className="text-muted-foreground">Fee Paid</span>
                <span className="font-semibold">{service.fee === 0 ? 'Free' : `₹${service.fee}`}</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              You will receive SMS and email updates. Track the status from your citizen dashboard.
            </p>
            <div className="mt-6 flex gap-3">
              <Button className="flex-1" onClick={() => setSubmitted(false)}>Track Application</Button>
              <Button variant="outline" className="flex-1" onClick={onBack}>Back to Services</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <button onClick={onBack} className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to services
      </button>
      <Card>
        <CardHeader className="border-b">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <CardTitle>{service.name}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </div>
          </div>
          <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {service.days} days</span>
            <span className="flex items-center gap-1"><IndianRupee className="h-3.5 w-3.5" /> {service.fee === 0 ? 'Free' : `₹${service.fee}`}</span>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="fname">Full Name *</Label>
                <Input id="fname" placeholder="Enter your full name" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="mobile">Mobile Number *</Label>
                <Input id="mobile" placeholder="10-digit mobile number" maxLength={10} required />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="aadhaar">Aadhaar Number *</Label>
                <Input id="aadhaar" placeholder="12-digit Aadhaar" maxLength={12} required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ward">Ward Number *</Label>
                <Select required>
                  <SelectTrigger><SelectValue placeholder="Select ward" /></SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6].map((w) => (
                      <SelectItem key={w} value={`ward-${w}`}>Ward {w}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="address">Address *</Label>
              <Textarea id="address" placeholder="Complete address" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="purpose">Purpose of Application *</Label>
              <Textarea id="purpose" placeholder="Why are you applying for this service?" required />
            </div>
            <div className="space-y-1.5">
              <Label>Upload Documents *</Label>
              <div className="rounded-lg border-2 border-dashed border-border p-6 text-center">
                <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">
                  Drag & drop files here, or click to browse
                </p>
                <p className="text-xs text-muted-foreground">PDF, JPG, PNG · Max 5 MB each</p>
                <Input type="file" multiple className="mt-3 mx-auto max-w-xs" />
              </div>
              <p className="text-xs text-muted-foreground">
                Required: Aadhaar card, proof of residence{service.category === 'certificate' ? ', and supporting documents' : ''}
              </p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <h4 className="text-sm font-semibold">Declaration</h4>
              <p className="mt-1 text-xs text-muted-foreground">
                I declare that the information provided is true and correct to the best of my knowledge.
                I am aware that providing false information is punishable under law.
              </p>
              <label className="mt-3 flex items-center gap-2 text-sm">
                <input type="checkbox" required className="rounded" />
                I agree to the above declaration
              </label>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div>
                <p className="text-sm font-medium">Application Fee</p>
                <p className="text-xs text-muted-foreground">Payable online after submission</p>
              </div>
              <p className="text-xl font-bold">{service.fee === 0 ? 'Free' : `₹${service.fee}`}</p>
            </div>
            <Button type="submit" size="lg" className="w-full">Submit Application</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
