import Link from 'next/link';
import { Shield, Phone, Mail, MapPin, Facebook, Twitter, Youtube, Instagram } from 'lucide-react';
import { VILLAGE, GOV_LINKS } from '@/lib/data';

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Shield className="h-5 w-5" />
            </div>
            <p className="font-bold">{VILLAGE.gramPanchayat}</p>
          </div>
          <p className="text-sm text-muted-foreground">
            An e-Governance initiative under Digital India. Providing transparent, accessible
            and citizen-centric governance to {VILLAGE.name} village.
          </p>
          <div className="mt-4 flex gap-2">
            {[Facebook, Twitter, Youtube, Instagram].map((Icon, i) => (
              <span key={i} className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer">
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/services" className="hover:text-foreground">Citizen Services</Link></li>
            <li><Link href="/schemes" className="hover:text-foreground">Government Schemes</Link></li>
            <li><Link href="/complaints" className="hover:text-foreground">Register Complaint</Link></li>
            <li><Link href="/projects" className="hover:text-foreground">Development Projects</Link></li>
            <li><Link href="/finance" className="hover:text-foreground">Finance & Budget</Link></li>
            <li><Link href="/payments" className="hover:text-foreground">Online Payments</Link></li>
            <li><Link href="/documents" className="hover:text-foreground">Documents</Link></li>
            <li><Link href="/gram-sabha" className="hover:text-foreground">Gram Sabha</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Important Govt. Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {GOV_LINKS.map((l) => (
              <li key={l.name}>
                <a href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                  {l.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Contact Panchayat</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Panchayat Bhawan, {VILLAGE.name}, Block {VILLAGE.block}, {VILLAGE.district}, {VILLAGE.state} - {VILLAGE.pincode}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <span>01826-220xxx</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0" />
              <span>contact@{VILLAGE.name.toLowerCase()}.panchayat.gov.in</span>
            </li>
          </ul>
          <div className="mt-4 rounded-md bg-muted p-3 text-xs text-muted-foreground">
            <p className="font-semibold text-foreground">Office Hours</p>
            <p>Mon - Fri: 9:00 AM - 5:00 PM</p>
            <p>Sat: 9:00 AM - 1:00 PM</p>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {VILLAGE.gramPanchayat}. All rights reserved.</p>
          <p>Powered by Digital India | Best viewed in Chrome, Firefox & Edge</p>
        </div>
      </div>
    </footer>
  );
}
