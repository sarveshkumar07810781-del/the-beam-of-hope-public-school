import {
  MonitorPlay,
  Cpu,
  BookOpen,
  Droplets,
  Trophy,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { FACILITIES, SCHOOL_IMAGES, type FacilityItem } from '../data/schoolData';
import type { PageId } from '../types';

interface FacilitiesPageProps {
  onNavigate: (page: PageId) => void;
}

function FacilityIcon({ icon }: { icon: FacilityItem['icon'] }) {
  const cls = 'h-5 w-5';
  switch (icon) {
    case 'monitor':
      return <MonitorPlay className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'book':
      return <BookOpen className={cls} />;
    case 'droplets':
      return <Droplets className={cls} />;
    case 'trophy':
      return <Trophy className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
  }
}

export function FacilitiesPage({ onNavigate }: FacilitiesPageProps) {
  return (
    <div className="page-enter">
      <PageHeader
        currentLabel="Facilities"
        eyebrow="Campus Infrastructure"
        title="Modern Facilities Built for Safe, Focused Learning"
        description="Explore our digital classrooms, practical computer lab, school library, hygiene safeguards, and co-curricular activity spaces."
        onNavigate={onNavigate}
      />

      {/* Featured Photography Highlights */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="h-60 overflow-hidden bg-[#0F2557] sm:h-72">
                <ImageWithFallback
                  src={SCHOOL_IMAGES.computerLab}
                  alt="Students working in the modern computer lab at The Beam Of Hope Sr. Sec. School"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold text-[#D97706]">Digital Literacy</p>
                <h2 className="mt-1 text-xl font-bold text-[#0F2557]">Modern Computer Lab</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Supervised desktop workstations introduce students to computing fundamentals,
                  typing, office productivity, and safe digital habits aligned with modern school
                  education.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="h-60 overflow-hidden bg-[#0F2557] sm:h-72">
                <ImageWithFallback
                  src={SCHOOL_IMAGES.library}
                  alt="Peaceful well-stocked school library with study tables and bookshelves"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold text-[#D97706]">Reading &amp; Reference</p>
                <h2 className="mt-1 text-xl font-bold text-[#0F2557]">
                  Well-Stocked School Library
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  A calm scholarly reading space lined with NCERT/HBSE reference books, general
                  knowledge handbooks, Hindi and English storybooks, and daily periodicals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete 3x2 Facilities Breakdown */}
      <section className="border-t border-slate-200/70 bg-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase">
              Every Campus Essential
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2557] sm:text-3xl">
              Six Pillars of Our Daily Campus Experience
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {FACILITIES.map((facility) => (
              <div
                key={facility.id}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-150 hover:border-[#0F2557]/30 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                  <FacilityIcon icon={facility.icon} />
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0F2557]">
                  {facility.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#D97706]">{facility.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {facility.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-[#0F2557]">
                Want to see our classrooms and labs in person?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Parents are welcome to tour the campus Monday to Saturday between 8:00 AM and 2:00 PM.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-[#0F2557] transition-colors hover:bg-[#d97706] hover:text-white"
            >
              Schedule a Visit
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
