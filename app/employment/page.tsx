'use client';

import {
  Briefcase, Users, TrendingUp, Award, Lightbulb, GraduationCap,
  MapPin, IndianRupee, Calendar, Phone,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { EMPLOYMENT } from '@/lib/data';

export default function EmploymentPage() {
  return (
    <div className="animate-fade-in">
      <PageHero
        title="Employment & Livelihoods"
        subtitle="Jobs, skill programs, self-help groups and career guidance"
        icon={Briefcase}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Employment' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Jobs */}
        <SectionHeader title="Current Job Openings" description="Government, contract and MNREGA positions" />
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {EMPLOYMENT.jobs.map((j) => (
            <Card key={j.title} className="transition-all hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Briefcase className="h-5 w-5" /></div>
                    <div>
                      <p className="font-semibold">{j.title}</p>
                      <p className="text-xs text-muted-foreground">{j.type} · {j.duration}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs">{j.openings} open</Badge>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-bold text-success">{j.wage}</span>
                  <Button size="sm">Apply</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* SHGs */}
        <div className="mt-8">
          <SectionHeader title="Self Help Groups" description="Community livelihood groups in the village" />
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {EMPLOYMENT.shgs.map((s) => (
              <Card key={s.name}>
                <CardContent className="p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent"><Users className="h-5 w-5" /></div>
                  <p className="mt-3 font-semibold">{s.name}</p>
                  <p className="text-xs text-muted-foreground">{s.activity}</p>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{s.members} members</span>
                    <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {s.contact}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Programs */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-base">Skill Development Programs</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {[
                { name: 'PMKVY - Pradhan Mantri Kaushal Vikas Yojana', desc: 'Free short-term skill training', icon: Award },
                { name: 'DDU-GKY', desc: 'Rural youth skill training & placement', icon: GraduationCap },
                { name: 'RSETI', desc: 'Entrepreneurship development', icon: Lightbulb },
                { name: 'NRLM - National Rural Livelihood Mission', desc: 'SHG promotion & microfinance', icon: Users },
              ].map((p) => (
                <div key={p.name} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><p.icon className="h-4 w-4" /></div>
                  <div><p className="text-sm font-semibold">{p.name}</p><p className="text-xs text-muted-foreground">{p.desc}</p></div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Career Guidance</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="rounded-lg bg-muted p-3">
                <p className="font-semibold">Upcoming Training</p>
                <p className="mt-1 text-xs text-muted-foreground">Electrician & Plumbing course at RSETI Phagwara. 45-day residential program. Stipend ₹1,500/month.</p>
                <Button size="sm" className="mt-2">Register Interest</Button>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <p className="font-semibold">Govt. Vacancies</p>
                <p className="mt-1 text-xs text-muted-foreground">Punjab Police recruitment for 1746 constable posts. Last date: 31 Aug 2026.</p>
                <Button size="sm" variant="outline" className="mt-2">View Notification</Button>
              </div>
              <div className="rounded-lg bg-muted p-3">
                <p className="font-semibold">Entrepreneurship Support</p>
                <p className="mt-1 text-xs text-muted-foreground">Mudra Loan up to ₹10 lakh available through SBI. No collateral for loans up to ₹50,000.</p>
                <Button size="sm" variant="outline" className="mt-2">Learn More</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
