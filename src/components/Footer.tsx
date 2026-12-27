import { Phone, MapPin, Clock } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';
import { SchoolCrest } from './SchoolCrest';
import type { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

const QUICK_LINKS: { label: string; page: PageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Academics (1–12)', page: 'academics' },
  { label: 'Facilities', page: 'facilities' },
  { label: 'Results & Honors', page: 'results' },
  { label: 'Notice Board', page: 'notices' },
  { label: 'Contact & Admission', page: 'contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0F2557] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex cursor-pointer items-center gap-3 text-left"
            >
              <SchoolCrest className="h-11 w-11 shrink-0" inverted />
              <div>
                <p className="text-lg leading-tight font-bold tracking-tight text-white">
                  {SCHOOL_INFO.name}
                </p>
                <p className="mt-0.5 text-xs text-[#F59E0B]">
                  {SCHOOL_INFO.affiliationShort} · Since {SCHOOL_INFO.established}
                </p>
              </div>
            </button>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Recognized co-educational senior secondary school providing disciplined, modern, and
              value-based education from Class 1st to 12th in Punhana, Nuh.
            </p>

            <p className="mt-4 text-xs text-white/80">
              UDISE Code:{' '}
              <span className="font-mono font-semibold text-[#F59E0B] tabular-nums">
                {SCHOOL_INFO.udise}
              </span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold tracking-wide text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {QUICK_LINKS.map((link) => (
                <li key={link.page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    className="cursor-pointer transition-colors hover:text-[#F59E0B]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold tracking-wide text-white">Campus Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{SCHOOL_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <div className="flex flex-wrap gap-x-3 gap-y-1 tabular-nums">
                  <a
                    href={`tel:+${SCHOOL_INFO.primaryPhoneRaw}`}
                    className="transition-colors hover:text-[#F59E0B]"
                  >
                    {SCHOOL_INFO.primaryPhone}
                  </a>
                  <a
                    href={`tel:+${SCHOOL_INFO.secondaryPhoneRaw}`}
                    className="transition-colors hover:text-[#F59E0B]"
                  >
                    {SCHOOL_INFO.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{SCHOOL_INFO.timings}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>© 2026 {SCHOOL_INFO.name}. All rights reserved.</p>
          <p>
            UDISE: <span className="font-mono tabular-nums">{SCHOOL_INFO.udise}</span> · Punhana,
            District Nuh (Haryana)
          </p>
        </div>
      </div>
    </footer>
  );
}
