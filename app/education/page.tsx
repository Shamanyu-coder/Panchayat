'use client';

import {
  GraduationCap, BookOpen, Users, Award, Library, Brain,
  TrendingUp, School, Percent,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { EDUCATION } from '@/lib/data';

export default function EducationPage() {
  return (
    <div className="animate-fade-in">
      <PageHero
        title="Education Module"
        subtitle="Schools, teachers, scholarships and learning programs"
        icon={GraduationCap}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Education' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <EduStat icon={Users} label="Total Students" value={EDUCATION.stats.totalStudents.toString()} />
          <EduStat icon={Users} label="Total Teachers" value={EDUCATION.stats.totalTeachers.toString()} />
          <EduStat icon={Percent} label="Literacy Rate" value={`${EDUCATION.stats.literacyRate}%`} />
          <EduStat icon={TrendingUp} label="Girl Enrollment" value={`${EDUCATION.stats.girlEnrollment}%`} />
        </div>

        {/* Schools */}
        <div className="mt-8">
          <SectionHeader title="Schools & Institutions" description="Educational institutions in the village" />
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {EDUCATION.schools.map((s) => (
              <Card key={s.name} className="transition-all hover:shadow-md">
                <CardContent className="p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><School className="h-5 w-5" /></div>
                  <p className="mt-3 font-semibold leading-tight">{s.name}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    <Badge variant="secondary">{s.classes}</Badge>
                    <Badge variant="outline">{s.medium}</Badge>
                  </div>
                  <div className="mt-3 flex justify-between text-sm">
                    <span className="text-muted-foreground">Students: <span className="font-semibold text-foreground">{s.students}</span></span>
                    <span className="text-muted-foreground">Teachers: <span className="font-semibold text-foreground">{s.teachers}</span></span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Scholarships + Programs */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-base">Scholarships</CardTitle><CardDescription>Available for students</CardDescription></CardHeader>
            <CardContent className="space-y-2">
              {EDUCATION.scholarships.map((s) => (
                <div key={s.name} className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{s.name}</p>
                    <Badge variant="secondary" className="text-xs">{s.amount}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{s.eligible}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Training & Skill Programs</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {[
                { name: 'Digital Literacy Program', desc: 'Basic computer training for youth & adults', icon: Brain, seats: 30 },
                { name: 'Vocational Training', desc: 'Tailoring, repair & handicrafts', icon: Award, seats: 25 },
                { name: 'Village Library', desc: 'Free books & study space', icon: Library, seats: 0 },
                { name: 'PM e-Vidya', desc: 'Online learning via TV & mobile', icon: BookOpen, seats: 0 },
              ].map((p) => (
                <div key={p.name} className="flex items-center gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary"><p.icon className="h-4 w-4" /></div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                  {p.seats > 0 && <Badge variant="outline" className="text-xs">{p.seats} seats</Badge>}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Enrollment chart */}
        <Card className="mt-8">
          <CardHeader><CardTitle className="text-base">Education Indicators</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm"><span>Literacy Rate</span><span className="font-semibold">{EDUCATION.stats.literacyRate}%</span></div>
              <Progress value={EDUCATION.stats.literacyRate} className="mt-1.5 h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm"><span>Girl Enrollment</span><span className="font-semibold">{EDUCATION.stats.girlEnrollment}%</span></div>
              <Progress value={EDUCATION.stats.girlEnrollment} className="mt-1.5 h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm"><span>Dropout Rate</span><span className="font-semibold">{EDUCATION.stats.dropoutRate}%</span></div>
              <Progress value={EDUCATION.stats.dropoutRate} className="mt-1.5 h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function EduStat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <Card><CardContent className="p-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
      <p className="mt-3 text-2xl font-bold">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </CardContent></Card>
  );
}
