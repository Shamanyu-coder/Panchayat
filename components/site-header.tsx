'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu, X, ChevronDown, Globe, Search, Bell, User,
  Home, FileText, Users, Landmark, Megaphone, BarChart3,
  Wallet, MapPin, MessageSquare, Shield, GraduationCap,
  Leaf, HeartHandshake, Briefcase, Settings, FileCheck,
} from 'lucide-react';
import { Button } from './ui/button';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuLabel, DropdownMenuSeparator,
} from './ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from './ui/sheet';
import { ThemeToggle } from './theme-toggle';
import { useLang, LANGUAGES } from './language-provider';
import { VILLAGE, ANNOUNCEMENTS } from '@/lib/data';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/services', label: 'Citizen Services', icon: FileText },
  { href: '/schemes', label: 'Schemes', icon: Landmark },
  { href: '/complaints', label: 'Complaints', icon: MessageSquare },
  { href: '/projects', label: 'Projects', icon: BarChart3 },
  { href: '/finance', label: 'Finance', icon: Wallet },
  { href: '/payments', label: 'Payments', icon: Wallet },
  { href: '/documents', label: 'Documents', icon: FileCheck },
  { href: '/gram-sabha', label: 'Gram Sabha', icon: Users },
  { href: '/village', label: 'Village', icon: MapPin },
  { href: '/agriculture', label: 'Agriculture', icon: Leaf },
  { href: '/health', label: 'Health', icon: HeartHandshake },
  { href: '/education', label: 'Education', icon: GraduationCap },
  { href: '/employment', label: 'Employment', icon: Briefcase },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/admin', label: 'Admin', icon: Settings },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { lang, setLang } = useLang();

  const searchResults = searchQuery
    ? NAV.filter((n) => n.label.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 6)
    : NAV.slice(0, 8);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement ticker */}
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-1.5">
          <span className="hidden shrink-0 rounded bg-accent px-2 py-0.5 font-semibold text-accent-foreground sm:inline">
            NOTICE
          </span>
          <div className="relative flex-1 overflow-hidden">
            <div className="animate-marquee whitespace-nowrap">
              {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((a, i) => (
                <span key={i} className="mx-6 inline-block">
                  {a.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4">
          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 overflow-y-auto p-0">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex h-16 items-center gap-2 border-b px-4">
                <Emblem />
                <div className="leading-tight">
                  <p className="text-sm font-bold">{VILLAGE.gramPanchayat}</p>
                  <p className="text-xs text-muted-foreground">e-Panchayat Portal</p>
                </div>
              </div>
              <nav className="flex flex-col p-2">
                {NAV.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                      pathname === item.href
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted'
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <Emblem />
            <div className="hidden leading-tight sm:block">
              <p className="text-sm font-bold tracking-tight">{VILLAGE.gramPanchayat}</p>
              <p className="text-[11px] text-muted-foreground">
                Block {VILLAGE.block}, {VILLAGE.district}, {VILLAGE.state}
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="ml-4 hidden flex-1 items-center gap-0.5 lg:flex">
            {NAV.slice(0, 7).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  pathname === item.href
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground/70 hover:bg-muted hover:text-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground/70 hover:bg-muted hover:text-foreground">
                  More <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                {NAV.slice(7).map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <div className="relative">
              <Button variant="ghost" size="icon" aria-label="Search" className="h-9 w-9" onClick={() => setSearchOpen(!searchOpen)}>
                <Search className="h-4 w-4" />
              </Button>
              {searchOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setSearchOpen(false)} />
                  <div className="absolute right-0 top-full z-50 mt-2 w-72 rounded-lg border border-border bg-card shadow-xl">
                    <div className="border-b border-border p-2">
                      <div className="relative">
                        <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                          autoFocus
                          placeholder="Search portal..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full rounded-md bg-muted py-2 pl-8 pr-3 text-sm outline-none placeholder:text-muted-foreground"
                        />
                      </div>
                    </div>
                    <div className="max-h-72 overflow-y-auto p-1.5">
                      {searchResults.length > 0 ? searchResults.map((r) => (
                        <Link key={r.href} href={r.href} onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm hover:bg-muted">
                          <r.icon className="h-4 w-4 text-muted-foreground" />
                          {r.label}
                        </Link>
                      )) : (
                        <p className="px-2.5 py-4 text-center text-sm text-muted-foreground">No results found</p>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Language */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1.5">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline">{LANGUAGES.find((l) => l.code === lang)?.label}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Select Language</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {LANGUAGES.map((l) => (
                  <DropdownMenuItem key={l.code} onClick={() => setLang(l.code)}>
                    {l.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <ThemeToggle />

            <Button variant="ghost" size="icon" aria-label="Notifications" className="relative h-9 w-9">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />
            </Button>

            <Button asChild size="sm" className="ml-1 gap-1.5">
              <Link href="/login">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Login</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Emblem() {
  return (
    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
      <Shield className="h-5 w-5" />
    </div>
  );
}
