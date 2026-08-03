'use client';

import {
  Users, Calendar, FileText, CheckSquare, Video, MapPin,
  Clock, Download, UserCheck, Megaphone, ChevronRight, BadgeCheck,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { MEETINGS, STAFF } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function GramSabhaPage() {
  const upcoming = MEETINGS.filter((m) => m.status === 'scheduled');
  const past = MEETINGS.filter((m) => m.status === 'completed');

  return (
    <div className="animate-fade-in">
      <PageHero
        title="Gram Sabha & Administration"
        subtitle="Meetings, members, committees and office information"
        icon={Users}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Gram Sabha' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Upcoming meeting highlight */}
        {upcoming.length > 0 && (
          <Card className="overflow-hidden border-primary/30">
            <div className="govt-gradient-soft">
              <CardContent className="flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div>
                    <Badge className="mb-1 bg-accent text-accent-foreground">Next Meeting</Badge>
                    <h3 className="text-lg font-bold">{upcoming[0].title}</h3>
                    <p className="text-sm text-muted-foreground">{upcoming[0].agenda}</p>
                    <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {upcoming[0].date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 11:00 AM</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Panchayat Bhawan</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button>Set Reminder</Button>
                  <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Agenda</Button>
                </div>
              </CardContent>
            </div>
          </Card>
        )}

        {/* Meeting list */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeader title="Meeting History" description="Past Gram Sabha & committee meetings" />
            <div className="mt-4 space-y-3">
              {past.map((m) => (
                <Card key={m.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge variant="secondary" className="text-xs">{m.type}</Badge>
                          <Badge variant="outline" className="text-xs bg-success/10 text-success">Completed</Badge>
                        </div>
                        <h3 className="mt-1.5 font-semibold">{m.title}</h3>
                        <p className="text-xs text-muted-foreground">{m.date} · {m.agenda}</p>
                      </div>
                      <div className="text-right">
                        <p className="flex items-center gap-1 text-sm font-semibold"><UserCheck className="h-4 w-4 text-success" /> {m.attendance}</p>
                        <p className="text-xs text-muted-foreground">attended</p>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button variant="outline" size="sm"><FileText className="mr-1.5 h-3.5 w-3.5" /> Minutes</Button>
                      <Button variant="outline" size="sm"><Video className="mr-1.5 h-3.5 w-3.5" /> Recording</Button>
                      <Button variant="outline" size="sm"><Download className="mr-1.5 h-3.5 w-3.5" /> Resolution</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle className="text-base">Voting & Resolutions</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm"><span>Annual Budget 2026-27</span><span className="font-semibold">Passed</span></div>
                  <Progress value={88} className="mt-1 h-1.5" />
                  <p className="mt-1 text-xs text-muted-foreground">88% in favor · 312 votes</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm"><span>Property Tax Revision</span><span className="font-semibold">Pending</span></div>
                  <Progress value={0} className="mt-1 h-1.5" />
                  <p className="mt-1 text-xs text-muted-foreground">Voting on 15 Aug</p>
                </div>
                <div>
                  <div className="flex justify-between text-sm"><span>Street Light Project</span><span className="font-semibold">Passed</span></div>
                  <Progress value={95} className="mt-1 h-1.5" />
                  <p className="mt-1 text-xs text-muted-foreground">95% in favor</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle className="text-base">Office Hours</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Mon - Fri</span><span className="font-medium">9 AM - 5 PM</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Saturday</span><span className="font-medium">9 AM - 1 PM</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Sunday</span><span className="font-medium">Closed</span></div>
                <div className="mt-2 rounded-lg bg-muted p-3 text-xs">
                  <p className="font-semibold">Public Grievance Day</p>
                  <p className="text-muted-foreground">Every Wednesday, 11 AM - 1 PM</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Staff Directory */}
        <div className="mt-10">
          <SectionHeader title="Staff Directory" description="Panchayat representatives and officials" />
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {STAFF.map((s) => (
              <Card key={s.id} className="transition-all hover:shadow-sm">
                <CardContent className="p-4 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
                    {s.name.split(' ').slice(-2).map((n) => n[0]).join('')}
                  </div>
                  <p className="mt-3 text-sm font-semibold">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.role}</p>
                  {s.ward !== '—' && <Badge variant="outline" className="mt-1.5 text-xs">Ward {s.ward}</Badge>}
                  <div className="mt-3 flex justify-center gap-2 text-xs text-muted-foreground">
                    <span>{s.phone}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
