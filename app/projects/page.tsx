'use client';

import { useState } from 'react';
import {
  BarChart3, MapPin, IndianRupee, Calendar, Building, User,
  CheckCircle2, Clock, FileText, TrendingUp, Filter, ArrowLeft,
  Image as ImageIcon, Video, FileCheck,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { PageHero, SectionHeader } from '@/components/page-hero';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import { PROJECTS } from '@/lib/data';
import { cn } from '@/lib/utils';

const STATUS_CONFIG = {
  planning: { label: 'Planning', color: 'bg-muted text-muted-foreground' },
  tender: { label: 'Tender', color: 'bg-amber-500/10 text-amber-600' },
  in_progress: { label: 'In Progress', color: 'bg-blue-500/10 text-blue-600' },
  completed: { label: 'Completed', color: 'bg-success/10 text-success' },
};

const BUDGET_DATA = [
  { name: 'Completed', value: 91.7, color: 'hsl(var(--success))' },
  { name: 'In Progress', value: 55.0, color: 'hsl(217 91% 60%)' },
  { name: 'Tender', value: 24.0, color: 'hsl(38 92% 50%)' },
  { name: 'Planning', value: 31.0, color: 'hsl(var(--muted-foreground))' },
];

export default function ProjectsPage() {
  const [selected, setSelected] = useState<typeof PROJECTS[number] | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const filtered = PROJECTS.filter((p) => filter === 'all' || p.status === filter);
  const totalBudget = PROJECTS.reduce((s, p) => s + p.budget, 0);
  const totalSpent = PROJECTS.reduce((s, p) => s + p.spent, 0);
  const completed = PROJECTS.filter((p) => p.status === 'completed').length;

  if (selected) return <ProjectDetail project={selected} onBack={() => setSelected(null)} />;

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Development Projects"
        subtitle="Transparent tracking of village infrastructure & welfare projects"
        icon={BarChart3}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Projects' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <KpiCard label="Total Projects" value={PROJECTS.length.toString()} icon={FileText} color="primary" />
          <KpiCard label="Total Budget" value={`₹${totalBudget}L`} icon={IndianRupee} color="blue" />
          <KpiCard label="Total Spent" value={`₹${totalSpent}L`} icon={TrendingUp} color="success" />
          <KpiCard label="Completed" value={completed.toString()} icon={CheckCircle2} color="success" />
        </div>

        {/* Charts */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-base">Budget vs Spent by Project</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={PROJECTS.map((p) => ({ name: p.name.split(' - ')[0].slice(0, 15), Budget: p.budget, Spent: p.spent }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="Budget" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Spent" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">Budget by Status</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={BUDGET_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                    {BUDGET_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Filter */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {['all', 'planning', 'tender', 'in_progress', 'completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-sm font-medium capitalize transition-colors',
                filter === f ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/70'
              )}
            >
              {f === 'all' ? 'All' : f.replace('_', ' ')}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const sc = STATUS_CONFIG[p.status];
            return (
              <Card key={p.id} className="flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer" onClick={() => setSelected(p)}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">{p.id}</span>
                    <Badge className={cn('text-xs', sc.color)}>{sc.label}</Badge>
                  </div>
                  <CardTitle className="mt-2 text-base leading-tight">{p.name}</CardTitle>
                  <CardDescription className="text-xs">{p.category} · {p.department}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Progress</span><span className="font-semibold text-foreground">{p.progress}%</span>
                    </div>
                    <Progress value={p.progress} className="mt-1.5 h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1 text-muted-foreground"><IndianRupee className="h-3.5 w-3.5" /> Budget ₹{p.budget}L</div>
                    <div className="flex items-center gap-1 text-muted-foreground"><Calendar className="h-3.5 w-3.5" /> {p.endDate}</div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm" className="w-full">View Details</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, icon: Icon, color }: { label: string; value: string; icon: React.ComponentType<{ className?: string }>; color: string }) {
  const map: Record<string, string> = {
    primary: 'bg-primary/10 text-primary', success: 'bg-success/10 text-success',
    blue: 'bg-blue-500/10 text-blue-500',
  };
  return (
    <Card><CardContent className="p-4">
      <div className={cn('flex h-10 w-10 items-center justify-center rounded-lg', map[color])}><Icon className="h-5 w-5" /></div>
      <p className="mt-3 text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </CardContent></Card>
  );
}

function ProjectDetail({ project, onBack }: { project: typeof PROJECTS[number]; onBack: () => void }) {
  const sc = STATUS_CONFIG[project.status];
  return (
    <div className="animate-fade-in">
      <PageHero
        title={project.name}
        subtitle={`${project.category} · ${project.department}`}
        icon={BarChart3}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Projects', href: '/projects' }, { label: project.id }]}
      />
      <div className="mx-auto max-w-4xl px-4 py-8">
        <button onClick={onBack} className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to projects
        </button>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader><CardTitle className="text-base">Project Overview</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <Row icon={Building} label="Category" value={project.category} />
                <Row icon={IndianRupee} label="Budget" value={`₹${project.budget} Lakh`} />
                <Row icon={TrendingUp} label="Spent" value={`₹${project.spent} Lakh (${Math.round(project.spent / project.budget * 100)}%)`} />
                <Row icon={FileText} label="Funding Source" value={project.funding} />
                <Row icon={User} label="Contractor" value={project.contractor} />
                <Row icon={Calendar} label="Duration" value={`${project.startDate} → ${project.endDate}`} />
                <Row icon={MapPin} label="GPS Location" value={project.location} />
                <Row icon={CheckCircle2} label="Status" value={sc.label} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-base">Progress</CardTitle></CardHeader>
              <CardContent>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Completion</span>
                  <span className="font-bold">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-3" />
                <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs">
                  {['Planning', 'Tender', 'Execution', 'Handover'].map((stage, i) => {
                    const threshold = i * 25;
                    const active = project.progress > threshold;
                    return (
                      <div key={stage} className={cn('rounded-lg p-2', active ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground')}>
                        <CheckCircle2 className="mx-auto h-4 w-4" />
                        <p className="mt-1">{stage}</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-base">Documents</CardTitle></CardHeader>
              <CardContent>
                <div className="grid gap-2 sm:grid-cols-2">
                  {['Tender Notice', 'Work Order', 'Estimate', 'Completion Report'].map((doc) => (
                    <div key={doc} className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm hover:bg-muted cursor-pointer">
                      <FileCheck className="h-4 w-4 text-primary" />
                      <span className="flex-1">{doc}</span>
                      <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader><CardTitle className="text-base">Location</CardTitle></CardHeader>
              <CardContent>
                <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                  <iframe
                    title="Project location"
                    className="h-full w-full"
                    loading="lazy"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=75.73%2C31.20%2C75.80%2C31.25&layer=mapnik&marker=31.22%2C75.76"
                  />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{project.location}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-base">Before / After</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="mb-1 text-xs font-medium text-muted-foreground">Before</p>
                  <div className="flex aspect-video items-center justify-center rounded-lg bg-muted">
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                  </div>
                </div>
                <div>
                  <p className="mb-1 text-xs font-medium text-muted-foreground">After</p>
                  <div className="flex aspect-video items-center justify-center rounded-lg bg-muted">
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-4 w-4" /></div>
      <div><p className="text-xs text-muted-foreground">{label}</p><p className="text-sm font-medium">{value}</p></div>
    </div>
  );
}
