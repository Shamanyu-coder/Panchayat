'use client';

import {
  BarChart3, Users, Landmark, CheckCircle2, Award, Wallet, Clock,
  TrendingUp, Activity, FileText, Download,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PageHero, SectionHeader } from '@/components/page-hero';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  Area, AreaChart,
} from 'recharts';
import { ANALYTICS, ACTIVITY_FEED } from '@/lib/data';
import { cn } from '@/lib/utils';

const KPI_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users, landmark: Landmark, 'check-circle': CheckCircle2,
  award: Award, wallet: Wallet, clock: Clock,
};

const ACTIVITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'file-text': FileText, 'check-circle': CheckCircle2, wallet: Wallet,
  megaphone: Activity, star: Award, receipt: FileText,
};

export default function AnalyticsPage() {
  return (
    <div className="animate-fade-in">
      <PageHero
        title="Analytics Dashboard"
        subtitle="Real-time insights across panchayat operations"
        icon={BarChart3}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Analytics' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* KPIs */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {ANALYTICS.kpis.map((k) => {
            const Icon = KPI_ICONS[k.icon] || Activity;
            return (
              <Card key={k.label}>
                <CardContent className="p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-4 w-4" /></div>
                  <p className="mt-2.5 text-xl font-bold">{k.value}</p>
                  <p className="text-xs text-muted-foreground">{k.label}</p>
                  <p className={cn('mt-1 text-xs font-medium', k.trend === 'up' ? 'text-success' : 'text-destructive')}>
                    {k.change}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts row 1 */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-base">Certificate Issuance Trend</CardTitle><CardDescription>Monthly breakdown by type</CardDescription></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={ANALYTICS.certificateTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Line dataKey="birth" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
                  <Line dataKey="death" stroke="hsl(var(--destructive))" strokeWidth={2} dot={false} />
                  <Line dataKey="income" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
                  <Line dataKey="residence" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Complaints by Department</CardTitle><CardDescription>Total grievances this year</CardDescription></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={ANALYTICS.complaintByDept}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="dept" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" angle={-15} textAnchor="end" height={50} />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Bar dataKey="count" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts row 2 */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader><CardTitle className="text-base">Scheme Enrollment</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie data={ANALYTICS.schemeEnrollment} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ value }) => value}>
                    {ANALYTICS.schemeEnrollment.map((_, i) => <Cell key={i} fill={`hsl(var(--chart-${(i % 5) + 1}))`} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Ward-wise Complaints</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={ANALYTICS.wardComplaints} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis dataKey="ward" type="category" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Bar dataKey="complaints" fill="hsl(var(--accent))" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Revenue Trend</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={[
                  { month: 'Feb', revenue: 12.4 }, { month: 'Mar', revenue: 28.5 },
                  { month: 'Apr', revenue: 14.2 }, { month: 'May', revenue: 16.0 },
                  { month: 'Jun', revenue: 18.2 }, { month: 'Jul', revenue: 22.1 },
                ]}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--success))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--success))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Area dataKey="revenue" name="₹L" stroke="hsl(var(--success))" fill="url(#revGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Activity feed + Reports */}
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-base">Live Activity Feed</CardTitle>
              <Badge className="bg-success/10 text-success"><span className="mr-1 h-1.5 w-1.5 animate-pulse rounded-full bg-success" /> Live</Badge>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {ACTIVITY_FEED.map((a) => {
                  const Icon = ACTIVITY_ICONS[a.icon] || Activity;
                  return (
                    <div key={a.id} className="flex items-center gap-3 rounded-lg p-2.5 hover:bg-muted">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Icon className="h-4 w-4" /></div>
                      <p className="flex-1 text-sm"><span className="font-medium">{a.user}</span> <span className="text-muted-foreground">{a.action}</span></p>
                      <span className="text-xs text-muted-foreground">{a.time}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Generate Reports</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {['Monthly Report', 'Financial Report', 'Complaint Report', 'Scheme Report', 'Project Report', 'Citizen Report'].map((r) => (
                <button key={r} className="flex w-full items-center justify-between rounded-lg border border-border p-3 text-sm hover:bg-muted">
                  <span className="flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /> {r}</span>
                  <Download className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              ))}
              <Button className="mt-2 w-full" variant="outline"><Download className="mr-2 h-4 w-4" /> Export All (CSV)</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
