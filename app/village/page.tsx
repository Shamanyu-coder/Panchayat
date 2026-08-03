'use client';

import {
  MapPin, GraduationCap, Cross, Baby, Landmark, CreditCard,
  Shield, Zap, Bus, ShoppingBasket, Phone, Navigation,
  BookOpen, Users, Home, Heart, Image as ImageIcon,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { VILLAGE, STATS, FACILITIES } from '@/lib/data';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'graduation-cap': GraduationCap, cross: Cross, baby: Baby, landmark: Landmark,
  'credit-card': CreditCard, shield: Shield, zap: Zap, bus: Bus,
  'shopping-basket': ShoppingBasket,
};

export default function VillagePage() {
  return (
    <div className="animate-fade-in">
      <PageHero
        title="Village Information"
        subtitle={`${VILLAGE.name} Gram Panchayat — history, demographics and facilities`}
        icon={MapPin}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Village' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* History + Demographics */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-base">About {VILLAGE.name}</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              <p>
                {VILLAGE.name} is a gram panchayat in Block {VILLAGE.block}, District {VILLAGE.district},
                {VILLAGE.state}, located at 31.22°N, 75.76°E. The village covers an area of {VILLAGE.areaSqKm} sq km
                and has been an inhabited settlement since the early 20th century.
              </p>
              <p>
                The gram panchayat was formally established in {VILLAGE.established}. Agriculture is the primary
                occupation, with {STATS.agricultureArea} sq km of cultivable land growing wheat, basmati paddy,
                maize and sugarcane. The village is well-connected by an all-weather road to {VILLAGE.block} town.
              </p>
              <p>
                {VILLAGE.name} has a rich cultural heritage with annual festivals celebrated at the village gurdwara
                and community hall. The literacy rate stands at {STATS.literacyRate}%, and the sex ratio is
                {STATS.sexRatio} females per 1000 males.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">Demographics</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <DemoRow icon={Users} label="Population" value={STATS.population.toLocaleString()} />
              <DemoRow icon={Home} label="Households" value={STATS.households.toLocaleString()} />
              <DemoRow icon={Users} label="Voters" value={STATS.voters.toLocaleString()} />
              <DemoRow icon={Heart} label="Sex Ratio" value={`${STATS.sexRatio}/1000`} />
              <DemoRow icon={BookOpen} label="Literacy" value={`${STATS.literacyRate}%`} />
              <DemoRow icon={MapPin} label="Area" value={`${VILLAGE.areaSqKm} sq km`} />
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        <Card className="mt-6 overflow-hidden">
          <CardContent className="p-0">
            <div className="h-96 w-full bg-muted">
              <iframe
                title="Village map"
                className="h-full w-full"
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=75.73%2C31.20%2C75.80%2C31.25&layer=mapnik&marker=31.22%2C75.76"
              />
            </div>
          </CardContent>
        </Card>

        {/* Facilities */}
        <div className="mt-8">
          <SectionHeader title="Village Facilities" description="Schools, hospitals, banks and essential services" />
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {FACILITIES.map((f) => {
              const Icon = ICONS[f.icon] || MapPin;
              return (
                <Card key={f.id} className="transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <CardContent className="p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                    <p className="mt-3 text-sm font-semibold leading-tight">{f.name}</p>
                    <Badge variant="outline" className="mt-1.5 text-xs">{f.type}</Badge>
                    <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Navigation className="h-3 w-3" /> {f.distance} km</span>
                      <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {f.contact}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Tourist places */}
        <div className="mt-8">
          <SectionHeader title="Places of Interest" description="Notable locations in and around the village" />
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              { name: 'Village Pond', desc: 'Historic 4-acre pond, recently renovated under MNREGA', img: 0 },
              { name: 'Gurdwara Sahib', desc: 'Central place of worship, built in 1952', img: 1 },
              { name: 'Community Hall', desc: 'Newly constructed hall for events and meetings', img: 2 },
            ].map((p) => (
              <Card key={p.name} className="overflow-hidden">
                <div className="flex aspect-video items-center justify-center bg-muted">
                  <ImageIcon className="h-10 w-10 text-muted-foreground" />
                </div>
                <CardContent className="p-4">
                  <p className="font-semibold">{p.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DemoRow({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-sm text-muted-foreground"><Icon className="h-4 w-4" /> {label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}
