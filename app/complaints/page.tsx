'use client';

import { useState } from 'react';
import {
  MessageSquare, Search, Plus, CheckCircle2, Clock, AlertCircle,
  Star, Send, Image as ImageIcon, Video, MapPin, ArrowLeft,
  ThumbsUp, ThumbsDown, BarChart3, Filter,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PageHero, SectionHeader } from '@/components/page-hero';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { COMPLAINTS, COMPLAINT_TIMELINE } from '@/lib/data';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400', dot: 'bg-amber-500' },
  in_progress: { label: 'In Progress', color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400', dot: 'bg-blue-500' },
  resolved: { label: 'Resolved', color: 'bg-success/10 text-success', dot: 'bg-success' },
};

const PRIORITY_CONFIG = {
  high: { label: 'High', color: 'bg-destructive/10 text-destructive' },
  medium: { label: 'Medium', color: 'bg-amber-500/10 text-amber-600' },
  low: { label: 'Low', color: 'bg-muted text-muted-foreground' },
};

const DEPT_DATA = [
  { dept: 'Sanitation', count: 42 },
  { dept: 'Electricity', count: 38 },
  { dept: 'Public Works', count: 35 },
  { dept: 'Water', count: 28 },
  { dept: 'Health', count: 18 },
  { dept: 'Others', count: 22 },
];

const STATUS_DATA = [
  { name: 'Resolved', value: 1247, color: 'hsl(var(--success))' },
  { name: 'In Progress', value: 86, color: 'hsl(217 91% 60%)' },
  { name: 'Pending', value: 42, color: 'hsl(38 92% 50%)' },
];

type View = 'list' | 'register' | 'track';

export default function ComplaintsPage() {
  const [view, setView] = useState<View>('list');
  const [trackId, setTrackId] = useState('');
  const [tracked, setTracked] = useState<typeof COMPLAINTS[number] | null>(null);

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Complaint Management"
        subtitle="Register, track and resolve grievances with full transparency"
        icon={MessageSquare}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Complaints' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {view === 'list' && (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <StatBox label="Total Complaints" value="1,375" icon={MessageSquare} color="primary" />
              <StatBox label="Resolved" value="1,247" icon={CheckCircle2} color="success" />
              <StatBox label="In Progress" value="86" icon={Clock} color="blue" />
              <StatBox label="Pending" value="42" icon={AlertCircle} color="amber" />
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-2">
                <Button onClick={() => setView('register')}><Plus className="mr-2 h-4 w-4" /> Register Complaint</Button>
                <Button variant="outline" onClick={() => setView('track')}>Track Status</Button>
              </div>
            </div>

            {/* Analytics */}
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader><CardTitle className="text-base">Complaints by Department</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={DEPT_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="dept" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                      <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                      <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                      <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle className="text-base">Status Distribution</CardTitle></CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={STATUS_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                        {STATUS_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                      <Legend wrapperStyle={{ fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Complaint list */}
            <div className="mt-8">
              <SectionHeader title="Recent Complaints" description="Latest grievances filed by citizens" />
              <div className="mt-4 space-y-3">
                {COMPLAINTS.map((c) => {
                  const sc = STATUS_CONFIG[c.status];
                  const pc = PRIORITY_CONFIG[c.priority];
                  return (
                    <Card key={c.id} className="transition-all hover:shadow-sm">
                      <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-primary">{c.id}</span>
                            <Badge variant="outline" className="text-xs">{c.department}</Badge>
                            <Badge className={cn('text-xs', sc.color)}><span className={cn('mr-1 h-1.5 w-1.5 rounded-full', sc.dot)} />{sc.label}</Badge>
                            <Badge variant="secondary" className={cn('text-xs', pc.color)}>{pc.label} Priority</Badge>
                          </div>
                          <p className="mt-1.5 font-medium">{c.title}</p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            {c.citizen} · Ward {c.ward} · {c.date} · {c.updates} updates
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {c.rating > 0 ? (
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="h-4 w-4 fill-accent text-accent" />
                              <span className="font-medium">{c.rating}.0</span>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">Awaiting rating</span>
                          )}
                          <Button variant="outline" size="sm" onClick={() => { setTracked(c); setView('track'); }}>
                            Track
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {view === 'register' && <RegisterComplaint onBack={() => setView('list')} />}
        {view === 'track' && !tracked && (
          <TrackComplaint onBack={() => setView('list')} />
        )}
        {view === 'track' && tracked && (
          <ComplaintDetail complaint={tracked} onBack={() => { setTracked(null); setView('list'); }} />
        )}
      </div>
    </div>
  );
}

function StatBox({ label, value, icon: Icon, color }: { label: string; value: string; icon: React.ComponentType<{ className?: string }>; color: string }) {
  const colorMap: Record<string, string> = {
    primary: 'bg-primary/10 text-primary', success: 'bg-success/10 text-success',
    blue: 'bg-blue-500/10 text-blue-500', amber: 'bg-amber-500/10 text-amber-500',
  };
  return (
    <Card>
      <CardContent className="p-4">
        <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg', colorMap[color])}>
          <Icon className="h-5 w-5" />
        </div>
        <p className="mt-3 text-2xl font-bold">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
}

function RegisterComplaint({ onBack }: { onBack: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg">
        <Card className="text-center">
          <CardContent className="p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="mt-4 text-xl font-bold">Complaint Registered!</h2>
            <p className="mt-2 text-sm text-muted-foreground">Your complaint ID is:</p>
            <p className="mt-1 font-mono text-lg font-bold text-primary">CMP-2026-{Math.floor(1000 + Math.random() * 9000)}</p>
            <p className="mt-3 text-xs text-muted-foreground">Save this ID to track your complaint. You will receive SMS updates.</p>
            <Button className="mt-6" onClick={onBack}>Back to Complaints</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <button onClick={onBack} className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>
      <Card>
        <CardHeader><CardTitle>Register a New Complaint</CardTitle><CardDescription>Fill in the details below</CardDescription></CardHeader>
        <CardContent>
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); toast.success('Complaint registered!'); }} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="cname">Your Name *</Label>
                <Input id="cname" required placeholder="Full name" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cmobile">Mobile Number *</Label>
                <Input id="cmobile" required placeholder="10-digit mobile" maxLength={10} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Department *</Label>
                <Select required>
                  <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                  <SelectContent>
                    {['Sanitation', 'Electricity', 'Public Works', 'Water Supply', 'Public Health', 'Environment', 'Street Light'].map((d) => (
                      <SelectItem key={d} value={d}>{d}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Ward *</Label>
                <Select required>
                  <SelectTrigger><SelectValue placeholder="Select ward" /></SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6].map((w) => <SelectItem key={w} value={`ward-${w}`}>Ward {w}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ctitle">Complaint Title *</Label>
              <Input id="ctitle" required placeholder="Brief title of the issue" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cdesc">Description *</Label>
              <Textarea id="cdesc" required placeholder="Describe the issue in detail" rows={4} />
            </div>
            <div className="space-y-1.5">
              <Label>Upload Images / Videos</Label>
              <div className="rounded-lg border-2 border-dashed border-border p-6 text-center">
                <ImageIcon className="mx-auto h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">Upload photos or videos of the issue</p>
                <p className="text-xs text-muted-foreground">JPG, PNG, MP4 · Max 10 MB</p>
                <Input type="file" multiple className="mt-3 mx-auto max-w-xs" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="loc">GPS Location</Label>
              <div className="flex gap-2">
                <Input id="loc" placeholder="Auto-detect or enter manually" />
                <Button type="button" variant="outline" size="icon"><MapPin className="h-4 w-4" /></Button>
              </div>
            </div>
            <Button type="submit" size="lg" className="w-full">Submit Complaint</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function TrackComplaint({ onBack }: { onBack: () => void }) {
  return (
    <div className="mx-auto max-w-lg">
      <button onClick={onBack} className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>
      <Card>
        <CardHeader><CardTitle>Track Your Complaint</CardTitle><CardDescription>Enter your complaint ID</CardDescription></CardHeader>
        <CardContent>
          <form onSubmit={(e) => { e.preventDefault(); toast.info('Enter a valid complaint ID from the list'); }} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="tid">Complaint ID *</Label>
              <Input id="tid" placeholder="e.g. CMP-2026-0421" required />
            </div>
            <Button type="submit" className="w-full" size="lg"><Search className="mr-2 h-4 w-4" /> Track Status</Button>
            <p className="text-center text-xs text-muted-foreground">Tip: Click "Track" on any complaint in the list to see its timeline.</p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function ComplaintDetail({ complaint, onBack }: { complaint: typeof COMPLAINTS[number]; onBack: () => void }) {
  const [rating, setRating] = useState(complaint.rating);
  const sc = STATUS_CONFIG[complaint.status];

  return (
    <div className="mx-auto max-w-3xl">
      <button onClick={onBack} className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>
      <Card className="mb-4">
        <CardContent className="p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-sm font-bold text-primary">{complaint.id}</span>
            <Badge className={cn(sc.color)}>{sc.label}</Badge>
            <Badge variant="outline">{complaint.department}</Badge>
          </div>
          <h2 className="mt-2 text-lg font-semibold">{complaint.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Filed by {complaint.citizen} · Ward {complaint.ward} · {complaint.date}
          </p>
        </CardContent>
      </Card>

      <Card className="mb-4">
        <CardHeader><CardTitle className="text-base">Complaint Timeline</CardTitle></CardHeader>
        <CardContent>
          <div className="relative space-y-5 pl-6">
            <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-border" />
            {COMPLAINT_TIMELINE.map((t, i) => (
              <div key={i} className="relative">
                <div className={cn(
                  'absolute -left-[1.4rem] flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-card',
                  i === COMPLAINT_TIMELINE.length - 1 ? 'bg-success' : 'bg-primary'
                )}>
                  <div className="h-1.5 w-1.5 rounded-full bg-white" />
                </div>
                <p className="text-sm font-semibold">{t.status}</p>
                <p className="text-xs text-muted-foreground">{t.date} · by {t.by}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t.note}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {complaint.status === 'resolved' && (
        <Card>
          <CardHeader><CardTitle className="text-base">Rate Resolution & Feedback</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} onClick={() => { setRating(n); toast.success('Thank you for your feedback!'); }}>
                  <Star className={cn('h-7 w-7 transition-colors', n <= rating ? 'fill-accent text-accent' : 'fill-muted text-muted')} />
                </button>
              ))}
            </div>
            <Textarea placeholder="Share your feedback about the resolution..." rows={3} />
            <div className="flex gap-2">
              <Button size="sm" onClick={() => toast.success('Feedback submitted')}><Send className="mr-2 h-3.5 w-3.5" /> Submit Feedback</Button>
              <Button size="sm" variant="outline"><ThumbsUp className="mr-2 h-3.5 w-3.5" /> Helpful</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
