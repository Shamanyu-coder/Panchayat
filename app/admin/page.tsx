'use client';

import { useState } from 'react';
import {
  Settings, Users, Shield, Building, Landmark, FileText, MessageSquare,
  Wallet, Users2, Image as ImageIcon, Newspaper, ScrollText, Database,
  Search, MoreVertical, CheckCircle2, Clock, AlertCircle, Plus,
  Download, Filter, TrendingUp, Activity, Lock,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { ROLES, STAFF, COMPLAINTS, SCHEMES, NEWS } from '@/lib/data';
import { cn } from '@/lib/utils';

const SIDEBAR = [
  { id: 'dashboard', label: 'Dashboard', icon: Activity },
  { id: 'users', label: 'Users & Roles', icon: Users },
  { id: 'departments', label: 'Departments', icon: Building },
  { id: 'schemes', label: 'Schemes', icon: Landmark },
  { id: 'complaints', label: 'Complaints', icon: MessageSquare },
  { id: 'finance', label: 'Finance', icon: Wallet },
  { id: 'meetings', label: 'Meetings', icon: Users2 },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'news', label: 'News & CMS', icon: Newspaper },
  { id: 'logs', label: 'Audit Logs', icon: ScrollText },
  { id: 'backups', label: 'Backups', icon: Database },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function AdminPage() {
  const [active, setActive] = useState('dashboard');

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Admin Panel"
        subtitle="Complete content management & system administration"
        icon={Settings}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Admin' }]}
      />
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        {/* Sidebar */}
        <aside className="hidden w-56 shrink-0 lg:block">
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
          </nav>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1">
          {active === 'dashboard' && <AdminDashboard />}
          {active === 'users' && <UsersRoles />}
          {active === 'departments' && <Departments />}
          {active === 'schemes' && <SchemesAdmin />}
          {active === 'complaints' && <ComplaintsAdmin />}
          {active === 'finance' && <FinanceAdmin />}
          {active === 'meetings' && <MeetingsAdmin />}
          {active === 'gallery' && <GalleryAdmin />}
          {active === 'news' && <NewsAdmin />}
          {active === 'logs' && <AuditLogs />}
          {active === 'backups' && <Backups />}
          {active === 'settings' && <SystemSettings />}
        </div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <AdminStat icon={Users} label="Total Users" value="4,820" trend="+2.1%" />
        <AdminStat icon={MessageSquare} label="Open Complaints" value="128" trend="-5%" />
        <AdminStat icon={FileText} label="Pending Approvals" value="24" trend="+8" />
        <AdminStat icon={Wallet} label="Revenue (₹L)" value="168.2" trend="+8.4%" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Pending Approvals</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {[
              { type: 'Income Certificate', applicant: 'Harpreet Singh', days: 2 },
              { type: 'Water Connection', applicant: 'Gurpreet Singh', days: 4 },
              { type: 'PMAY-G Application', applicant: 'Rajinder Pal', days: 1 },
              { type: 'Old Age Pension', applicant: 'Sukhdev Kaur', days: 6 },
            ].map((a, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div>
                  <p className="text-sm font-medium">{a.type}</p>
                  <p className="text-xs text-muted-foreground">{a.applicant} · {a.days} days pending</p>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="outline" className="h-7 text-xs text-success">Approve</Button>
                  <Button size="sm" variant="outline" className="h-7 text-xs text-destructive">Reject</Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">System Health</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <HealthRow label="API Uptime" value="99.98%" status="good" />
            <HealthRow label="Database" value="Healthy" status="good" />
            <HealthRow label="Storage Used" value="42%" status="warn" />
            <HealthRow label="Active Sessions" value="156" status="good" />
            <HealthRow label="Backup Status" value="Last: 2 hr ago" status="good" />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Recent Audit Log</CardTitle></CardHeader>
        <CardContent className="space-y-2">
          {[
            { user: 'Secretary', action: 'Approved APP-2026-1038', time: '5 min ago', ip: '10.0.0.12' },
            { user: 'Accountant', action: 'Recorded payment PAY-2026-089', time: '20 min ago', ip: '10.0.0.18' },
            { user: 'Super Admin', action: 'Updated role permissions for DEO', time: '1 hr ago', ip: '10.0.0.1' },
            { user: 'Dept. Officer', action: 'Resolved CMP-2026-0418', time: '2 hr ago', ip: '10.0.0.22' },
          ].map((l, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-border p-2.5 text-sm">
              <Lock className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="font-medium">{l.user}</span>
              <span className="text-muted-foreground">{l.action}</span>
              <span className="ml-auto text-xs text-muted-foreground">{l.time} · {l.ip}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function UsersRoles() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search users..." className="pl-9" />
        </div>
        <Button><Plus className="mr-2 h-4 w-4" /> Add User</Button>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Roles & Permissions</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-2">
            {ROLES.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><Shield className="h-4 w-4" /></div>
                  <div>
                    <p className="text-sm font-medium">{r.label}</p>
                    <p className="text-xs text-muted-foreground">{r.description}</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {['Read', 'Write', 'Delete', 'Approve'].map((p, i) => (
                    <Badge key={p} variant="outline" className={cn('text-xs', i < (r.id === 'super_admin' ? 4 : r.id === 'citizen' ? 1 : 3) ? 'bg-success/10 text-success' : 'bg-muted text-muted-foreground')}>{p}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Staff & Officials</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b text-left text-xs text-muted-foreground">
                <th className="pb-2 font-medium">Name</th><th className="pb-2 font-medium">Role</th><th className="pb-2 font-medium">Ward</th><th className="pb-2 font-medium">Contact</th><th className="pb-2 font-medium">Actions</th>
              </tr></thead>
              <tbody>
                {STAFF.map((s) => (
                  <tr key={s.id} className="border-b last:border-0">
                    <td className="py-2.5 font-medium">{s.name}</td>
                    <td className="py-2.5 text-muted-foreground">{s.role}</td>
                    <td className="py-2.5">{s.ward}</td>
                    <td className="py-2.5 text-xs">{s.phone}</td>
                    <td className="py-2.5"><Button variant="ghost" size="sm"><MoreVertical className="h-4 w-4" /></Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Departments() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {['Sanitation', 'Electricity', 'Public Works', 'Water Supply', 'Public Health', 'Environment', 'Street Light', 'Women & Child Dev', 'Rural Development'].map((d) => (
        <Card key={d}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Building className="h-5 w-5" /></div>
              <Button variant="ghost" size="sm"><MoreVertical className="h-4 w-4" /></Button>
            </div>
            <p className="mt-3 font-semibold">{d}</p>
            <p className="text-xs text-muted-foreground">{Math.floor(20 + Math.random() * 30)} complaints · {Math.floor(2 + Math.random() * 4)} staff</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function SchemesAdmin() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between"><CardTitle className="text-base">Manage Schemes</CardTitle><Button size="sm"><Plus className="mr-2 h-4 w-4" /> Add Scheme</Button></CardHeader>
      <CardContent className="space-y-2">
        {SCHEMES.map((s) => (
          <div key={s.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <p className="text-sm font-medium">{s.name}</p>
              <p className="text-xs text-muted-foreground">{s.short} · {s.beneficiaries} beneficiaries</p>
            </div>
            <Badge variant="outline" className="bg-success/10 text-success text-xs">Active</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function ComplaintsAdmin() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Complaint Management</CardTitle></CardHeader>
      <CardContent className="space-y-2">
        {COMPLAINTS.slice(0, 5).map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div>
              <p className="text-sm font-medium">{c.title}</p>
              <p className="text-xs text-muted-foreground">{c.id} · {c.department} · {c.citizen}</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" className="h-7 text-xs">Assign</Button>
              <Button size="sm" className="h-7 text-xs">Resolve</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function FinanceAdmin() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <AdminStat icon={Wallet} label="Total Budget" value="₹285L" trend="+5%" />
        <AdminStat icon={TrendingUp} label="Collected" value="₹168L" trend="+8%" />
        <AdminStat icon={FileText} label="Pending Tax" value="₹12L" trend="-2%" />
        <AdminStat icon={Database} label="Asset Value" value="₹354L" trend="+1%" />
      </div>
      <Card>
        <CardHeader className="flex-row items-center justify-between"><CardTitle className="text-base">Vendor Payments</CardTitle><Button size="sm"><Plus className="mr-2 h-4 w-4" /> New Payment</Button></CardHeader>
        <CardContent className="space-y-2">
          {['Sharma Constructions - ₹2.4L', 'Green Energy Solutions - ₹9.2L', 'National Builders - ₹3.8L'].map((v, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-border p-3">
              <span className="text-sm">{v}</span>
              <Button size="sm" variant="outline">Approve</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function MeetingsAdmin() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between"><CardTitle className="text-base">Meeting Management</CardTitle><Button size="sm"><Plus className="mr-2 h-4 w-4" /> Schedule</Button></CardHeader>
      <CardContent className="space-y-2">
        {[
          { title: 'Gram Sabha - Q3 2026', date: '2026-08-15', status: 'scheduled' },
          { title: 'Finance Committee', date: '2026-07-08', status: 'completed' },
        ].map((m, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div><p className="text-sm font-medium">{m.title}</p><p className="text-xs text-muted-foreground">{m.date}</p></div>
            <Badge variant="outline" className={cn('text-xs', m.status === 'completed' ? 'bg-success/10 text-success' : 'bg-amber-500/10 text-amber-600')}>{m.status}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function GalleryAdmin() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between"><CardTitle className="text-base">Gallery Management</CardTitle><Button size="sm"><Plus className="mr-2 h-4 w-4" /> Upload</Button></CardHeader>
      <CardContent className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex aspect-square items-center justify-center rounded-lg bg-muted">
            <ImageIcon className="h-8 w-8 text-muted-foreground" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function NewsAdmin() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between"><CardTitle className="text-base">News & Notices</CardTitle><Button size="sm"><Plus className="mr-2 h-4 w-4" /> New Notice</Button></CardHeader>
      <CardContent className="space-y-2">
        {NEWS.map((n) => (
          <div key={n.id} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div><p className="text-sm font-medium">{n.title}</p><p className="text-xs text-muted-foreground">{n.date} · {n.category}</p></div>
            <Button variant="ghost" size="sm"><MoreVertical className="h-4 w-4" /></Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function AuditLogs() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-base">Audit Logs</CardTitle>
        <Button variant="outline" size="sm"><Download className="mr-2 h-3.5 w-3.5" /> Export</Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-1.5">
          {[
            { user: 'Super Admin', action: 'Login successful', time: '2026-07-28 09:14', ip: '10.0.0.1' },
            { user: 'Secretary', action: 'Approved APP-2026-1038', time: '2026-07-28 09:20', ip: '10.0.0.12' },
            { user: 'Accountant', action: 'Created payment record', time: '2026-07-28 10:05', ip: '10.0.0.18' },
            { user: 'DEO', action: 'Entered citizen data for 12 records', time: '2026-07-28 11:30', ip: '10.0.0.25' },
            { user: 'Dept. Officer', action: 'Updated complaint status CMP-2026-0418', time: '2026-07-28 14:15', ip: '10.0.0.22' },
            { user: 'Sarpanch', action: 'Published Gram Sabha notice', time: '2026-07-28 15:00', ip: '10.0.0.5' },
          ].map((l, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-border p-2.5 text-sm">
              <Lock className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="font-medium">{l.user}</span>
              <span className="text-muted-foreground">{l.action}</span>
              <span className="ml-auto text-xs text-muted-foreground">{l.time} · {l.ip}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function Backups() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">Database Backups</CardTitle></CardHeader>
      <CardContent className="space-y-2">
        {[
          { name: 'backup_2026-07-28_03-00.sql', size: '24.5 MB', time: '2 hours ago' },
          { name: 'backup_2026-07-27_03-00.sql', size: '24.2 MB', time: '1 day ago' },
          { name: 'backup_2026-07-26_03-00.sql', size: '24.0 MB', time: '2 days ago' },
        ].map((b) => (
          <div key={b.name} className="flex items-center justify-between rounded-lg border border-border p-3">
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 text-primary" />
              <div><p className="text-sm font-medium">{b.name}</p><p className="text-xs text-muted-foreground">{b.size} · {b.time}</p></div>
            </div>
            <Button variant="outline" size="sm"><Download className="mr-2 h-3.5 w-3.5" /> Restore</Button>
          </div>
        ))}
        <Button className="mt-2 w-full" variant="outline"><Plus className="mr-2 h-4 w-4" /> Create Backup Now</Button>
      </CardContent>
    </Card>
  );
}

function SystemSettings() {
  return (
    <Card>
      <CardHeader><CardTitle className="text-base">System Settings</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        <SettingRow label="Maintenance Mode" desc="Take portal offline for updates" />
        <SettingRow label="Allow New Registrations" desc="Citizens can self-register" defaultOn />
        <SettingRow label="OTP Login Required" desc="Force OTP for all logins" defaultOn />
        <SettingRow label="Auto-Backup Daily" desc="Run database backup at 3 AM" defaultOn />
        <SettingRow label="Rate Limiting" desc="100 requests per minute per IP" defaultOn />
        <SettingRow label="Session Timeout" desc="Auto logout after 30 min idle" defaultOn />
      </CardContent>
    </Card>
  );
}

function AdminStat({ icon: Icon, label, value, trend }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; trend: string }) {
  return (
    <Card><CardContent className="p-4">
      <div className="flex items-center justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-4 w-4" /></div>
        <span className="text-xs text-success">{trend}</span>
      </div>
      <p className="mt-2.5 text-xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </CardContent></Card>
  );
}

function HealthRow({ label, value, status }: { label: string; value: string; status: 'good' | 'warn' }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">{value}</span>
        <span className={cn('h-2 w-2 rounded-full', status === 'good' ? 'bg-success' : 'bg-amber-500')} />
      </div>
    </div>
  );
}

function SettingRow({ label, desc, defaultOn }: { label: string; desc: string; defaultOn?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border p-3">
      <div><p className="text-sm font-medium">{label}</p><p className="text-xs text-muted-foreground">{desc}</p></div>
      <input type="checkbox" defaultChecked={defaultOn} className="h-5 w-5" />
    </div>
  );
}
