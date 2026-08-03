'use client';

import { useState } from 'react';
import {
  LayoutDashboard, FileText, Award, MessageSquare, Wallet, Bell,
  Download, Clock, CheckCircle2, User, Home, Users, MapPin, Settings,
  LogOut, ChevronRight, Search, TrendingUp, Activity as ActivityIcon,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHero } from '@/components/page-hero';
import { ROLES, type Role } from '@/lib/data';
import { cn } from '@/lib/utils';

const SIDEBAR = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'applications', label: 'Applications', icon: FileText },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'complaints', label: 'Complaints', icon: MessageSquare },
  { id: 'payments', label: 'Payments', icon: Wallet },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'downloads', label: 'Downloads', icon: Download },
  { id: 'activity', label: 'Activity History', icon: ActivityIcon },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const USER_APPS = [
  { id: 'APP-2026-1042', service: 'Income Certificate', date: '2026-07-28', status: 'in_progress', progress: 60 },
  { id: 'APP-2026-1038', service: 'Residence Certificate', date: '2026-07-20', status: 'approved', progress: 100 },
  { id: 'APP-2026-1031', service: 'Water Connection', date: '2026-07-10', status: 'pending', progress: 20 },
];

const USER_CERTS = [
  { id: 'CERT-2026-0312', type: 'Residence Certificate', issued: '2026-07-22', valid: 'Permanent' },
  { id: 'CERT-2026-0298', type: 'Birth Certificate', issued: '2025-11-15', valid: 'Permanent' },
  { id: 'CERT-2026-0285', type: 'Family Certificate', issued: '2025-08-20', valid: 'Permanent' },
];

const USER_PAYMENTS = [
  { id: 'PAY-2026-089', type: 'Property Tax', amount: 3200, date: '2026-07-28', status: 'success' },
  { id: 'PAY-2026-071', type: 'Water Bill', amount: 480, date: '2026-06-25', status: 'success' },
  { id: 'PAY-2026-054', type: 'Certificate Fee', amount: 50, date: '2026-05-18', status: 'success' },
];

const FAMILY = [
  { name: 'Harpreet Singh', relation: 'Self', age: 42, occupation: 'Farmer' },
  { name: 'Manjit Kaur', relation: 'Wife', age: 39, occupation: 'Homemaker' },
  { name: 'Simran Singh', relation: 'Son', age: 16, occupation: 'Student' },
  { name: 'Jasleen Kaur', relation: 'Daughter', age: 12, occupation: 'Student' },
];

export default function DashboardPage() {
  const [active, setActive] = useState('overview');
  const [role, setRole] = useState<Role>('citizen');

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Citizen Dashboard"
        subtitle="Welcome back, Harpreet Singh · Ward 3"
        icon={LayoutDashboard}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Dashboard' }]}
      />

      {/* Role switcher (demo) */}
      <div className="border-b border-border bg-muted/30">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3">
          <span className="shrink-0 text-xs font-medium text-muted-foreground">View as:</span>
          {ROLES.map((r) => (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              className={cn(
                'shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors',
                role === r.id ? 'bg-primary text-primary-foreground' : 'bg-card text-muted-foreground hover:bg-muted'
              )}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        {/* Sidebar */}
        <aside className="hidden w-56 shrink-0 md:block">
          <nav className="sticky top-24 space-y-1">
            {SIDEBAR.map((item) => (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  active === item.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </nav>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          {active === 'overview' && <Overview role={role} />}
          {active === 'profile' && <Profile />}
          {active === 'applications' && <Applications />}
          {active === 'certificates' && <Certificates />}
          {active === 'complaints' && <Complaints />}
          {active === 'payments' && <Payments />}
          {active === 'notifications' && <Notifications />}
          {active === 'downloads' && <Downloads />}
          {active === 'activity' && <Activity />}
          {active === 'settings' && <SettingsTab />}
        </div>
      </div>
    </div>
  );
}

function Overview({ role }: { role: Role }) {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <Card className="overflow-hidden">
        <div className="govt-gradient">
          <CardContent className="p-6 text-primary-foreground">
            <h2 className="text-xl font-bold">Namaste, Harpreet Singh!</h2>
            <p className="mt-1 text-sm text-primary-foreground/80">
              You have 1 application in progress, 0 pending complaints and 3 certificates issued.
            </p>
          </CardContent>
        </div>
      </Card>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <DashStat icon={FileText} label="Applications" value="3" sub="1 in progress" />
        <DashStat icon={Award} label="Certificates" value="3" sub="All valid" />
        <DashStat icon={MessageSquare} label="Complaints" value="2" sub="0 pending" />
        <DashStat icon={Wallet} label="Payments" value="₹3,730" sub="This year" />
      </div>

      {/* Recent activity + Pending actions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Recent Applications</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {USER_APPS.map((a) => (
              <div key={a.id} className="flex items-center gap-3">
                <div className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg',
                  a.status === 'approved' ? 'bg-success/10 text-success' : a.status === 'pending' ? 'bg-amber-500/10 text-amber-600' : 'bg-blue-500/10 text-blue-500'
                )}>
                  {a.status === 'approved' ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{a.service}</p>
                  <p className="text-xs text-muted-foreground">{a.id} · {a.date}</p>
                </div>
                <Badge variant="outline" className={cn(
                  'text-xs capitalize',
                  a.status === 'approved' && 'bg-success/10 text-success',
                  a.status === 'pending' && 'bg-amber-500/10 text-amber-600',
                  a.status === 'in_progress' && 'bg-blue-500/10 text-blue-500'
                )}>{a.status.replace('_', ' ')}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Quick Actions</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[
              { label: 'Apply for Service', icon: FileText, href: '/services' },
              { label: 'Register Complaint', icon: MessageSquare, href: '/complaints' },
              { label: 'Pay Property Tax', icon: Wallet, href: '/finance' },
              { label: 'View Schemes', icon: Award, href: '/schemes' },
            ].map((a) => (
              <a key={a.label} href={a.href} className="flex flex-col items-center gap-2 rounded-lg border border-border p-4 text-center transition-all hover:bg-muted">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><a.icon className="h-5 w-5" /></div>
                <span className="text-xs font-medium">{a.label}</span>
              </a>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Role-specific panel */}
      {role !== 'citizen' && (
        <Card>
          <CardHeader><CardTitle className="text-base">{ROLES.find((r) => r.id === role)?.label} Panel</CardTitle><CardDescription>{ROLES.find((r) => r.id === role)?.description}</CardDescription></CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-3">
              <DashStat icon={TrendingUp} label="Pending Approvals" value="5" sub="Action required" />
              <DashStat icon={MessageSquare} label="Assigned Complaints" value="12" sub="3 high priority" />
              <DashStat icon={FileText} label="Documents to Verify" value="8" sub="Awaiting review" />
            </div>
            <Button className="mt-4" asChild><a href="/admin">Go to Admin Panel</a></Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function Profile() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Personal Information</CardTitle></CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name" value="Harpreet Singh" />
          <Field label="Father's Name" value="Gurmeet Singh" />
          <Field label="Mobile" value="98765-43001" />
          <Field label="Aadhaar" value="XXXX-XXXX-7842" />
          <Field label="Email" value="harpreet.singh@email.com" />
          <Field label="Date of Birth" value="14 March 1984" />
          <Field label="Gender" value="Male" />
          <Field label="Category" value="General" />
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Address</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" /> House No. 14, Ward 3, Sundarpur, Block Phagwara, Kapurthala, Punjab - 144401</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Family Members</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-2">
            {FAMILY.map((f) => (
              <div key={f.name} className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">{f.name.split(' ').map((n) => n[0]).join('')}</div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{f.name}</p>
                  <p className="text-xs text-muted-foreground">{f.relation} · {f.age} yrs · {f.occupation}</p>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Applications() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">My Applications</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        {USER_APPS.map((a) => (
          <div key={a.id} className="rounded-lg border border-border p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">{a.service}</p>
                <p className="text-xs text-muted-foreground">{a.id} · Applied {a.date}</p>
              </div>
              <Badge variant="outline" className={cn('text-xs capitalize', a.status === 'approved' && 'bg-success/10 text-success', a.status === 'pending' && 'bg-amber-500/10 text-amber-600', a.status === 'in_progress' && 'bg-blue-500/10 text-blue-500')}>
                {a.status.replace('_', ' ')}
              </Badge>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-xs text-muted-foreground"><span>Progress</span><span>{a.progress}%</span></div>
              <Progress value={a.progress} className="mt-1 h-1.5" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function Certificates() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">My Certificates</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        {USER_CERTS.map((c) => (
          <div key={c.id} className="flex items-center gap-3 rounded-lg border border-border p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success"><Award className="h-5 w-5" /></div>
            <div className="flex-1">
              <p className="font-medium">{c.type}</p>
              <p className="text-xs text-muted-foreground">{c.id} · Issued {c.issued} · {c.valid}</p>
            </div>
            <Button variant="outline" size="sm"><Download className="mr-1.5 h-3.5 w-3.5" /> Download</Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function Complaints() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between"><CardTitle className="text-base">My Complaints</CardTitle><Button size="sm" asChild><a href="/complaints">Register New</a></Button></CardHeader>
      <CardContent className="space-y-3">
        {[
          { id: 'CMP-2026-0421', title: 'Street light not working', status: 'in_progress', date: '2026-07-25' },
          { id: 'CMP-2026-0388', title: 'Garbage not collected', status: 'resolved', date: '2026-06-15' },
        ].map((c) => (
          <a key={c.id} href="/complaints" className="flex items-center gap-3 rounded-lg border border-border p-4 hover:bg-muted">
            <div className={cn('flex h-9 w-9 items-center justify-center rounded-lg', c.status === 'resolved' ? 'bg-success/10 text-success' : 'bg-blue-500/10 text-blue-500')}>
              {c.status === 'resolved' ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">{c.title}</p>
              <p className="text-xs text-muted-foreground">{c.id} · {c.date}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </a>
        ))}
      </CardContent>
    </Card>
  );
}

function Payments() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Payment History</CardTitle></CardHeader>
      <CardContent className="space-y-2">
        {USER_PAYMENTS.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <p className="text-sm font-medium">{p.type}</p>
              <p className="text-xs text-muted-foreground">{p.id} · {p.date}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">₹{p.amount.toLocaleString()}</p>
              <Badge variant="outline" className="bg-success/10 text-success text-xs">success</Badge>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function Notifications() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Notifications</CardTitle></CardHeader>
      <CardContent className="space-y-2">
        {[
          { text: 'Your Income Certificate application is under review', time: '2 hr ago', unread: true },
          { text: 'Property Tax payment of ₹3,200 successful', time: '1 day ago', unread: true },
          { text: 'Gram Sabha meeting on 15 August — agenda published', time: '2 days ago', unread: false },
          { text: 'PM Kisan 18th installment credited to your account', time: '5 days ago', unread: false },
        ].map((n, i) => (
          <div key={i} className={cn('flex items-start gap-3 rounded-lg p-3', n.unread ? 'bg-primary/5' : 'border border-border')}>
            <div className={cn('mt-1 h-2 w-2 shrink-0 rounded-full', n.unread ? 'bg-accent' : 'bg-muted')} />
            <div className="flex-1"><p className="text-sm">{n.text}</p><p className="text-xs text-muted-foreground">{n.time}</p></div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function Downloads() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Downloads</CardTitle></CardHeader>
      <CardContent className="space-y-2">
        {['Residence Certificate', 'Birth Certificate', 'Family Certificate', 'Property Tax Receipt 2026-27', 'Water Bill Receipt Jul 2026'].map((d) => (
          <div key={d} className="flex items-center justify-between rounded-lg border border-border p-3">
            <span className="flex items-center gap-2 text-sm"><FileText className="h-4 w-4 text-primary" /> {d}</span>
            <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function Activity() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Activity History</CardTitle></CardHeader>
      <CardContent>
        <div className="relative space-y-4 pl-6">
          <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-border" />
          {[
            { action: 'Applied for Income Certificate', time: '2 hours ago', icon: FileText },
            { action: 'Paid Property Tax ₹3,200', time: '1 day ago', icon: Wallet },
            { action: 'Residence Certificate issued', time: '5 days ago', icon: Award },
            { action: 'Registered complaint CMP-2026-0421', time: '1 week ago', icon: MessageSquare },
            { action: 'Profile updated', time: '2 weeks ago', icon: User },
          ].map((a, i) => (
            <div key={i} className="relative">
              <div className="absolute -left-[1.4rem] flex h-4 w-4 items-center justify-center rounded-full bg-primary ring-4 ring-card">
                <div className="h-1.5 w-1.5 rounded-full bg-white" />
              </div>
              <p className="text-sm font-medium">{a.action}</p>
              <p className="text-xs text-muted-foreground">{a.time}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function SettingsTab() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Settings</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-lg border border-border p-3">
          <div><p className="text-sm font-medium">SMS Notifications</p><p className="text-xs text-muted-foreground">Receive updates via SMS</p></div>
          <input type="checkbox" defaultChecked className="h-5 w-5" />
        </div>
        <div className="flex items-center justify-between rounded-lg border border-border p-3">
          <div><p className="text-sm font-medium">Email Notifications</p><p className="text-xs text-muted-foreground">Receive updates via email</p></div>
          <input type="checkbox" defaultChecked className="h-5 w-5" />
        </div>
        <div className="flex items-center justify-between rounded-lg border border-border p-3">
          <div><p className="text-sm font-medium">WhatsApp Updates</p><p className="text-xs text-muted-foreground">Get notifications on WhatsApp</p></div>
          <input type="checkbox" className="h-5 w-5" />
        </div>
        <div className="flex items-center justify-between rounded-lg border border-border p-3">
          <div><p className="text-sm font-medium">Two-Factor Authentication</p><p className="text-xs text-muted-foreground">Extra security with OTP</p></div>
          <input type="checkbox" defaultChecked className="h-5 w-5" />
        </div>
        <Button>Save Settings</Button>
      </CardContent>
    </Card>
  );
}

function DashStat({ icon: Icon, label, value, sub }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; sub?: string }) {
  return (
    <Card><CardContent className="p-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-4 w-4" /></div>
      <p className="mt-2.5 text-xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
      {sub && <p className="text-xs text-muted-foreground/70">{sub}</p>}
    </CardContent></Card>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-medium">{value}</p>
    </div>
  );
}
