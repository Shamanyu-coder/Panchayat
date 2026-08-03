'use client';

import {
  HeartPulse, Calendar, Stethoscope, Heart, Droplet, Ambulance,
  AlertCircle, Syringe, Phone, MapPin, Activity,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { HEALTH, EMERGENCY_CONTACTS } from '@/lib/data';

export default function HealthPage() {
  return (
    <div className="animate-fade-in">
      <PageHero
        title="Health Module"
        subtitle="Camps, doctors, blood banks and emergency health services"
        icon={HeartPulse}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Health' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Health camps */}
        <SectionHeader title="Upcoming Health Camps" description="Vaccination, check-up and specialist camps" />
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {HEALTH.camps.map((c) => (
            <Card key={c.id} className="transition-all hover:shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive"><Syringe className="h-5 w-5" /></div>
                  <Badge variant="secondary" className="text-xs">{c.date}</Badge>
                </div>
                <p className="mt-3 font-semibold">{c.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.location}</p>
                <p className="mt-2 text-sm">{c.services}</p>
                <Button variant="outline" size="sm" className="mt-3 w-full">Register</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Doctors + Blood banks */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-base">Available Doctors</CardTitle><CardDescription>At Primary Health Centre</CardDescription></CardHeader>
            <CardContent className="space-y-3">
              {HEALTH.doctors.map((d) => (
                <div key={d.name} className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"><Stethoscope className="h-5 w-5" /></div>
                  <div>
                    <p className="font-semibold">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{d.specialization}</p>
                    <p className="mt-1 text-xs"><Calendar className="mr-1 inline h-3 w-3" />{d.availability}</p>
                    <p className="text-xs"><Phone className="mr-1 inline h-3 w-3" />{d.contact}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Blood Banks & Emergency</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {HEALTH.bloodBanks.map((b) => (
                <div key={b.name} className="flex items-start gap-3 rounded-lg border border-border p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive"><Droplet className="h-5 w-5" /></div>
                  <div>
                    <p className="font-semibold">{b.name}</p>
                    <p className="text-xs"><MapPin className="mr-1 inline h-3 w-3" />{b.distance} away</p>
                    <p className="text-xs"><Phone className="mr-1 inline h-3 w-3" />{b.contact}</p>
                  </div>
                </div>
              ))}
              <div className="rounded-lg bg-amber-500/10 p-3">
                <p className="flex items-center gap-2 text-sm font-semibold text-amber-600"><AlertCircle className="h-4 w-4" /> Disease Alert</p>
                <p className="mt-1 text-xs text-muted-foreground">Dengue cases reported in nearby blocks. Prevent stagnant water. Use mosquito nets.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Emergency + Nutrition */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-base">Emergency Contacts</CardTitle></CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              {EMERGENCY_CONTACTS.filter((c) => ['ambulance', 'heart', 'shield'].includes(c.icon)).map((c) => (
                <div key={c.name} className="flex items-center gap-2 rounded-lg border border-border p-3">
                  <Ambulance className="h-5 w-5 text-destructive" />
                  <div><p className="text-xs text-muted-foreground">{c.name}</p><p className="font-bold">{c.number}</p></div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Nutrition Programs</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {[
                { name: 'Mid-Day Meal Scheme', desc: 'Hot cooked meals for school children', coverage: '575 students' },
                { name: 'Anganwadi Nutrition', desc: 'Supplementary nutrition for 0-6 yrs & mothers', coverage: '48 children' },
                { name: 'Poshan Abhiyaan', desc: 'Nutritional support for pregnant & lactating women', coverage: '62 women' },
              ].map((n) => (
                <div key={n.name} className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{n.name}</p>
                    <Badge variant="secondary" className="text-xs">{n.coverage}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{n.desc}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
