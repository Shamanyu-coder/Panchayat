'use client';

import {
  Leaf, CloudRain, Sun, Cloud, Wind, Droplet, Wheat, Sprout,
  TrendingUp, TrendingDown, IndianRupee, Calendar, Tractor, Snowflake,
  Beaker, ShieldCheck, MapPin,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PageHero, SectionHeader } from '@/components/page-hero';
import { AGRICULTURE } from '@/lib/data';
import { cn } from '@/lib/utils';

const FORECAST_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  sun: Sun, 'cloud-rain': CloudRain, 'cloud-sun': Cloud,
};

const CROP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  wheat: Wheat, sprout: Sprout,
};

export default function AgriculturePage() {
  const w = AGRICULTURE.weather;
  return (
    <div className="animate-fade-in">
      <PageHero
        title="Agriculture Module"
        subtitle="Weather, crops, subsidies, market prices and advisory for farmers"
        icon={Leaf}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Agriculture' }]}
      />
      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Weather */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2 overflow-hidden">
            <div className="govt-gradient-soft">
              <CardHeader><CardTitle className="text-base">Today's Weather</CardTitle><CardDescription>Sundarpur · Updated 10 min ago</CardDescription></CardHeader>
              <CardContent>
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-3">
                    <Cloud className="h-14 w-14 text-primary" />
                    <div>
                      <p className="text-4xl font-bold">{w.temp}°C</p>
                      <p className="text-sm text-muted-foreground">{w.condition}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-1.5"><Droplet className="h-4 w-4 text-blue-500" /> {w.humidity}%</div>
                    <div className="flex items-center gap-1.5"><Wind className="h-4 w-4" /> {w.wind} km/h</div>
                    <div className="flex items-center gap-1.5"><CloudRain className="h-4 w-4" /> {w.rainfall}</div>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-5 gap-2">
                  {w.forecast.map((f) => {
                    const Icon = FORECAST_ICONS[f.icon] || Sun;
                    return (
                      <div key={f.day} className="rounded-lg bg-card border border-border p-3 text-center">
                        <p className="text-xs font-medium">{f.day}</p>
                        <Icon className="mx-auto my-2 h-6 w-6 text-primary" />
                        <p className="text-sm font-semibold">{f.temp}°</p>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </div>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Crop Advisory</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="rounded-lg bg-blue-500/10 p-3">
                <p className="font-semibold text-blue-600 dark:text-blue-400">Paddy (Basmati)</p>
                <p className="text-xs text-muted-foreground">Transplanting stage. Maintain 2-3 cm water. Watch for blast disease.</p>
              </div>
              <div className="rounded-lg bg-success/10 p-3">
                <p className="font-semibold text-success">Wheat</p>
                <p className="text-xs text-muted-foreground">Harvested. Store in moisture-free conditions. Sell before monsoon.</p>
              </div>
              <div className="rounded-lg bg-amber-500/10 p-3">
                <p className="font-semibold text-amber-600">Maize</p>
                <p className="text-xs text-muted-foreground">Sowing stage. Apply 20 kg DAP per acre at sowing.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Crops */}
        <div className="mt-8">
          <SectionHeader title="Crop Calendar" description="Active crops in the village" />
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AGRICULTURE.crops.map((c) => {
              const Icon = CROP_ICONS[c.icon] || Sprout;
              return (
                <Card key={c.name}>
                  <CardContent className="p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success"><Icon className="h-5 w-5" /></div>
                    <p className="mt-3 font-semibold">{c.name}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs">
                      <Badge variant="secondary">{c.season}</Badge>
                      <Badge variant="outline">{c.area}</Badge>
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground">Stage: {c.stage}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Market prices + Subsidies */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle className="text-base">Market Prices (Mandi)</CardTitle><CardDescription>Latest MSP & market rates</CardDescription></CardHeader>
            <CardContent className="space-y-2">
              {AGRICULTURE.marketPrices.map((m) => (
                <div key={m.crop} className="flex items-center justify-between rounded-lg border border-border p-3">
                  <span className="text-sm font-medium">{m.crop}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{m.price}</span>
                    {m.trend === 'up' ? <TrendingUp className="h-4 w-4 text-success" /> : <TrendingDown className="h-4 w-4 text-destructive" />}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Government Subsidies</CardTitle><CardDescription>Available agricultural subsidies</CardDescription></CardHeader>
            <CardContent className="space-y-2">
              {AGRICULTURE.subsidies.map((s) => (
                <div key={s.name} className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{s.name}</span>
                    <Badge variant="secondary" className="text-xs">{s.amount}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{s.eligibility}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Resources */}
        <div className="mt-8">
          <SectionHeader title="Agricultural Resources" description="Machinery, storage and water resources" />
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'Cold Storage', desc: 'Phagwara Mandi · 8 km', icon: Snowflake, rate: '₹2/kg/day' },
              { name: 'Tractor Rental', desc: 'Sukhdev Singh · 98765-43020', icon: Tractor, rate: '₹500/hour' },
              { name: 'Seed Centre', desc: 'Krishi Vigyan Kendra', icon: Sprout, rate: 'Subsidized' },
              { name: 'Soil Testing', desc: 'Free at KVK', icon: Beaker, rate: 'Free' },
            ].map((r) => (
              <Card key={r.name}>
                <CardContent className="p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><r.icon className="h-5 w-5" /></div>
                  <p className="mt-3 font-semibold">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.desc}</p>
                  <Badge variant="outline" className="mt-2 text-xs">{r.rate}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
