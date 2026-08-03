'use client';

import Link from 'next/link';
import {
  Users, User, Heart, GraduationCap, BookOpen, MapPin, ArrowRight,
  Newspaper, Megaphone, Calendar, Phone, Star, Quote, ChevronRight,
  FileText, Landmark, MessageSquare, Wallet, Shield, Sparkles,
  TreePine, Droplet, Zap, Baby, Award, Home as HomeIcon,
  AlertCircle, Image as ImageIcon, Video,
} from 'lucide-react';
import {
  Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from '@/components/ui/accordion';
import { SectionHeader } from '@/components/page-hero';
import {
  VILLAGE, STATS, NEWS, ANNOUNCEMENTS, EVENTS, EMERGENCY_CONTACTS,
  SERVICES, SCHEMES, GALLERY, TESTIMONIALS, FAQS,
} from '@/lib/data';

const HERO_IMG = 'https://images.pexels.com/photos/12630109/pexels-photo-12630109.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const GALLERY_IMGS = [
  'https://images.pexels.com/photos/9429209/pexels-photo-9429209.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/16916622/pexels-photo-16916622.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/14814910/pexels-photo-14814910.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/11276073/pexels-photo-11276073.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/32095119/pexels-photo-32095119.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/37495850/pexels-photo-37495850.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

const QUICK_SERVICES = [
  { id: 'birth', name: 'Birth Certificate', icon: Baby, href: '/services' },
  { id: 'income', name: 'Income Certificate', icon: Wallet, href: '/services' },
  { id: 'residence', name: 'Residence Certificate', icon: HomeIcon, href: '/services' },
  { id: 'complaint', name: 'Register Complaint', icon: MessageSquare, href: '/complaints' },
  { id: 'schemes', name: 'Govt. Schemes', icon: Landmark, href: '/schemes' },
  { id: 'tax', name: 'Pay Property Tax', icon: Wallet, href: '/payments' },
  { id: 'projects', name: 'Development Projects', icon: FileText, href: '/projects' },
  { id: 'gramsabha', name: 'Gram Sabha', icon: Users, href: '/gram-sabha' },
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  shield: Shield, flame: Zap, ambulance: Heart, heart: Heart, baby: Baby,
  zap: Zap, droplet: Droplet, siren: AlertCircle,
};

export default function HomePage() {
  return (
    <div className="animate-fade-in">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Indian village landscape" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/50" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <div className="max-w-2xl text-primary-foreground">
            <Badge className="mb-4 bg-accent text-accent-foreground hover:bg-accent">
              <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Digital India Initiative
            </Badge>
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-balance md:text-5xl">
              {VILLAGE.gramPanchayat}
            </h1>
            <p className="mt-2 text-lg text-primary-foreground/80">
              Block {VILLAGE.block}, District {VILLAGE.district}, {VILLAGE.state} - {VILLAGE.pincode}
            </p>
            <p className="mt-4 max-w-xl text-base text-primary-foreground/90 md:text-lg">
              Welcome to the official digital gateway of {VILLAGE.name} village. Access citizen services,
              government schemes, complaints, development projects, finances and Gram Sabha — all in one place.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Link href="/services">Apply for Services <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link href="/dashboard">Citizen Login</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ANNOUNCEMENTS */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex items-start gap-3">
            <div className="flex shrink-0 items-center gap-1.5 rounded-md bg-accent/10 px-3 py-1.5 text-sm font-semibold text-accent">
              <Megaphone className="h-4 w-4" /> Announcements
            </div>
            <div className="flex-1 space-y-1">
              {ANNOUNCEMENTS.map((a) => (
                <div key={a.id} className="flex items-center gap-2 text-sm">
                  <span className={`h-1.5 w-1.5 rounded-full ${a.priority === 'high' ? 'bg-destructive' : 'bg-accent'}`} />
                  <span className="text-foreground/80">{a.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUICK SERVICES */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionHeader
          title="Quick Services"
          description="Most-accessed citizen services at your fingertips"
          action={<Button asChild variant="ghost" size="sm" className="gap-1"><Link href="/services">View all <ChevronRight className="h-4 w-4" /></Link></Button>}
        />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
          {QUICK_SERVICES.map((s) => (
            <Link key={s.id} href={s.href}>
              <Card className="group h-full transition-all hover:-translate-y-0.5 hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-2 p-4 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-medium leading-tight">{s.name}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* VILLAGE STATS */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <SectionHeader
            title="Village at a Glance"
            description="Key statistics of Sundarpur Gram Panchayat"
            action={<Button asChild variant="ghost" size="sm" className="gap-1"><Link href="/village">Explore village <ChevronRight className="h-4 w-4" /></Link></Button>}
          />
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            <StatCard icon={Users} label="Total Population" value={STATS.population.toLocaleString()} />
            <StatCard icon={User} label="Male" value={STATS.male.toLocaleString()} />
            <StatCard icon={User} label="Female" value={STATS.female.toLocaleString()} />
            <StatCard icon={Baby} label="Children" value={STATS.children.toLocaleString()} />
            <StatCard icon={Heart} label="Senior Citizens" value={STATS.seniorCitizens.toLocaleString()} />
            <StatCard icon={BookOpen} label="Literacy Rate" value={`${STATS.literacyRate}%`} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard icon={HomeIcon} label="Households" value={STATS.households.toLocaleString()} />
            <StatCard icon={Users} label="Voters" value={STATS.voters.toLocaleString()} />
            <StatCard icon={Heart} label="Sex Ratio" value={`${STATS.sexRatio}`} sub="/1000 males" />
            <StatCard icon={MapPin} label="Area" value={`${STATS.areaSqKm}`} sub="sq km" />
          </div>
        </div>
      </section>

      {/* ABOUT + MAP */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeader title="About the Panchayat" description="Our village, our governance" />
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                {VILLAGE.name} is a gram panchayat in Block {VILLAGE.block}, District {VILLAGE.district},
                {VILLAGE.state}. Established as a panchayat in {VILLAGE.established}, it serves a population
                of {STATS.population.toLocaleString()} across {STATS.households} households and 6 wards.
              </p>
              <p>
                The panchayat is headed by an elected Sarpanch and supported by a Deputy Sarpanch, 6 ward members
                and a Panchayat Secretary. It administers citizen services, development projects, finance,
                Gram Sabha meetings and implementation of Central & State government schemes.
              </p>
              <p>
                Agriculture is the primary livelihood, with {STATS.agricultureArea} sq km of cultivable land.
                The village is connected by an all-weather road to {VILLAGE.block} town and has a Primary Health
                Centre, two government schools, an Anganwadi centre and a community hall.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm"><Link href="/village">Village Information</Link></Button>
              <Button asChild variant="outline" size="sm"><Link href="/gram-sabha">Gram Sabha</Link></Button>
              <Button asChild variant="outline" size="sm"><Link href="/projects">Projects</Link></Button>
            </div>
          </div>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-80 w-full bg-muted">
                <iframe
                  title="Village map"
                  className="h-full w-full"
                  loading="lazy"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=75.73%2C31.20%2C75.80%2C31.25&layer=mapnik&marker=31.22%2C75.76"
                />
              </div>
              <div className="p-4 text-sm">
                <p className="font-medium">{VILLAGE.name} Village Location</p>
                <p className="text-muted-foreground">31.22°N, 75.76°E · Area {VILLAGE.areaSqKm} sq km</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* NEWS + EVENTS */}
      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeader
              title="Latest News & Notices"
              description="Updates from the Panchayat office"
              action={<Button asChild variant="ghost" size="sm" className="gap-1"><Link href="#">All news <ChevronRight className="h-4 w-4" /></Link></Button>}
            />
            <div className="mt-6 space-y-3">
              {NEWS.map((n) => (
                <Card key={n.id} className="transition-all hover:shadow-sm">
                  <CardContent className="flex gap-4 p-4">
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Newspaper className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">{n.category}</Badge>
                        <span className="text-xs text-muted-foreground">{n.date}</span>
                      </div>
                      <h3 className="mt-1 font-semibold leading-tight">{n.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{n.excerpt}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div>
            <SectionHeader title="Upcoming Events" />
            <div className="mt-6 space-y-3">
              {EVENTS.map((e) => (
                <Card key={e.id}>
                  <CardContent className="flex items-start gap-3 p-4">
                    <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-accent/10 text-accent">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">{e.date} · {e.time}</p>
                      <p className="font-medium leading-tight">{e.title}</p>
                      <p className="text-xs text-muted-foreground">{e.location}</p>
                      <Badge variant="outline" className="mt-1.5 text-xs">{e.type}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCHEMES */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionHeader
          title="Latest Government Schemes"
          description="Central & State schemes available for application"
          action={<Button asChild variant="ghost" size="sm" className="gap-1"><Link href="/schemes">All schemes <ChevronRight className="h-4 w-4" /></Link></Button>}
        />
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {SCHEMES.slice(0, 4).map((s) => (
            <Card key={s.id} className="flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-md">
              <CardHeader className="pb-3">
                <Badge variant="secondary" className="w-fit text-xs">{s.short}</Badge>
                <CardTitle className="mt-2 text-base leading-tight">{s.name}</CardTitle>
                <CardDescription className="text-xs">{s.ministry}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 pb-3">
                <p className="text-sm text-muted-foreground line-clamp-2">{s.benefits}</p>
                <p className="mt-2 text-xs font-medium">Beneficiaries: {s.beneficiaries}</p>
              </CardContent>
              <CardFooter className="pt-0">
                <Button asChild size="sm" className="w-full">
                  <Link href="/schemes">View & Apply</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* EMERGENCY CONTACTS */}
      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <SectionHeader title="Emergency Contacts" description="Important numbers for residents" />
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-8">
            {EMERGENCY_CONTACTS.map((c) => {
              const Icon = ICON_MAP[c.icon] || Phone;
              return (
                <Card key={c.name} className="text-center transition-all hover:shadow-sm">
                  <CardContent className="flex flex-col items-center gap-2 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-medium leading-tight">{c.name}</p>
                    <p className="text-sm font-bold text-primary">{c.number}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionHeader
          title="Photo Gallery"
          description="Glimpses of village life and events"
          action={<Button asChild variant="ghost" size="sm" className="gap-1"><Link href="#">Full gallery <ChevronRight className="h-4 w-4" /></Link></Button>}
        />
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {GALLERY.map((g, i) => (
            <div key={g.id} className="group relative overflow-hidden rounded-lg">
              <img
                src={GALLERY_IMGS[i % GALLERY_IMGS.length]}
                alt={g.title}
                className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-xs font-semibold text-white">{g.title}</p>
                <p className="text-[10px] text-white/80">{g.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <SectionHeader title="Citizen Testimonials" description="What residents say about our services" />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <Card key={t.id}>
                <CardContent className="p-5">
                  <Quote className="h-6 w-6 text-accent" />
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">{t.text}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">Ward {t.ward}</p>
                    </div>
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-3.5 w-3.5 ${i < t.rating ? 'fill-accent text-accent' : 'fill-muted text-muted'}`} />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionHeader title="Frequently Asked Questions" description="Answers to common citizen queries" />
        <div className="mx-auto mt-6 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {FAQS.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="rounded-lg border border-border px-4">
                <AccordionTrigger className="text-left text-sm font-medium hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="govt-gradient border-t border-border">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-primary-foreground">
          <h2 className="text-2xl font-bold md:text-3xl">Need help with a service?</h2>
          <p className="mx-auto mt-2 max-w-xl text-primary-foreground/80">
            Our AI Assistant can guide you through applications, check your scheme eligibility, and track your complaints — 24x7.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
              <Link href="/services">Browse Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon: Icon, label, value, sub,
}: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; sub?: string }) {
  return (
    <Card className="transition-all hover:shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Icon className="h-4 w-4" />
          <p className="text-xs font-medium">{label}</p>
        </div>
        <p className="mt-2 text-2xl font-bold tracking-tight">{value}</p>
        {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      </CardContent>
    </Card>
  );
}
