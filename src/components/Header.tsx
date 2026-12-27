import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { SchoolCrest } from './SchoolCrest';
import { SCHOOL_INFO } from '../data/schoolData';
import type { PageId } from '../types';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, defaultClass?: string) => void;
}

const NAV_LINKS: { label: string; page: PageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Academics', page: 'academics' },
  { label: 'Facilities', page: 'facilities' },
  { label: 'Results', page: 'results' },
  { label: 'Notices', page: 'notices' },
  { label: 'Contact', page: 'contact' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-150 ${
        scrolled ? 'shadow-md shadow-[#0F2557]/10' : ''
      }`}
    >
      {/* Top Affiliation & Admissions Strip */}
      <div className="bg-[#0F2557] text-white">
        <div className="mx-auto flex h-7 max-w-7xl items-center justify-between gap-3 px-3 text-[11px] sm:h-8 sm:px-6 sm:text-xs lg:px-8">
          <div className="flex min-w-0 items-center gap-2 text-white/90">
            <span className="shrink-0 whitespace-nowrap font-medium">
              UDISE: <span className="font-mono tabular-nums text-white">{SCHOOL_INFO.udise}</span>
            </span>
            <span aria-hidden="true" className="hidden text-white/40 sm:inline">
              ·
            </span>
            <span className="hidden truncate sm:inline">{SCHOOL_INFO.affiliation}</span>
            <span aria-hidden="true" className="text-white/40 sm:hidden">
              ·
            </span>
            <span className="shrink-0 whitespace-nowrap sm:hidden">HBSE</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-md bg-[#F59E0B] px-2 py-0.5 text-[10px] font-bold text-[#0F2557] transition-colors duration-150 hover:bg-[#fbbf24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:px-2.5 sm:text-[11px]"
          >
            <span className="hidden sm:inline">Admissions Open {SCHOOL_INFO.session}</span>
            <span className="sm:hidden">Admissions {SCHOOL_INFO.session}</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Main Header Surface */}
      <div className="border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
        {/* Top Row: Logo + Name (Left) | Desktop Nav (Left of Apply Now) | Solid Gold Apply Now (Right, Always Visible) */}
        <div className="mx-auto flex h-13 max-w-7xl items-center justify-between gap-3 px-3 sm:h-16 sm:px-6 lg:gap-6 lg:px-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex min-w-0 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2557] sm:gap-2.5"
          >
            <SchoolCrest className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
            <span className="truncate text-[15px] font-bold tracking-tight text-[#0F2557] xl:text-[17px]">
              <span className="xl:hidden">{SCHOOL_INFO.shortName}</span>
              <span className="hidden xl:inline">{SCHOOL_INFO.name}</span>
            </span>
          </button>

          <div className="flex shrink-0 items-center gap-3 lg:gap-5 xl:gap-6">
            {/* Desktop Horizontal Links directly left of Apply Now */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-4 lg:flex xl:gap-6"
            >
              {NAV_LINKS.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <button
                    key={link.page}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => onNavigate(link.page)}
                    className={`relative shrink-0 cursor-pointer whitespace-nowrap py-1 text-[13px] transition-colors duration-150 after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:origin-left after:bg-[#F59E0B] after:transition-transform after:duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2557] xl:text-sm ${
                      isActive
                        ? 'font-bold text-[#0F2557] after:scale-x-100'
                        : 'font-medium text-slate-600 after:scale-x-0 hover:text-[#0F2557] hover:after:scale-x-100'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Always-Visible Solid Gold Apply Now Button */}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#F59E0B] px-3.5 py-2 text-xs font-bold text-[#0F2557] shadow-sm transition-colors duration-150 hover:bg-[#d97706] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2557] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              Apply Now
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Visible Navigation Tabs Bar (No Hamburger Menu) */}
        <nav
          aria-label="Mobile page navigation"
          className="border-t border-slate-100 bg-[#F8FAFC] px-2 py-2 lg:hidden"
        >
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-1.5 sm:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onNavigate(link.page)}
                  className={`shrink-0 cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F2557] sm:px-3 sm:py-1.5 sm:text-xs ${
                    isActive
                      ? 'bg-[#0F2557] text-white shadow-xs'
                      : 'border border-slate-200/80 bg-white text-slate-700 hover:border-[#0F2557]/30 hover:text-[#0F2557]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
