import { BookOpen, Clock, ClipboardList, ShieldCheck, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';
import { SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import type { PageId } from '../types';

interface LibrarySectionProps {
  onNavigate?: (page: PageId) => void;
  showContactCta?: boolean;
  surface?: 'slate' | 'white';
}

const LIBRARY_DETAILS = [
  {
    icon: BookOpen,
    title: 'Books & Study Collection',
    description:
      'NCERT and HBSE textbooks, subject reference guides for Science, Commerce, and Arts, dictionaries, encyclopedias, General Knowledge handbooks, and Hindi & English storybooks.',
  },
  {
    icon: Clock,
    title: 'Library Timings & Periods',
    description:
      'Open Monday to Saturday from 8:00 AM to 2:00 PM. Dedicated weekly library periods are scheduled on the timetable so students from Classes 1 to 12 read regularly.',
  },
  {
    icon: ClipboardList,
    title: 'Book Issue & Return Policy',
    description:
      'Students can borrow books through the school library issue register for up to 7 days (renewable on request). Timely return and careful handling help every learner benefit.',
  },
  {
    icon: ShieldCheck,
    title: 'Quiet Reading Room Rules',
    description:
      'Well-lit seating and clearly labeled subject shelves maintain a peaceful, distraction-free study atmosphere supervised by teachers and office staff.',
  },
];

const QUICK_FACTS = [
  { label: 'Access', value: 'Classes 1st to 12th' },
  { label: 'Open Hours', value: 'Mon–Sat · 8 AM–2 PM' },
  { label: 'Languages', value: 'English & Hindi' },
  { label: 'Periodicals', value: 'Daily News & GK' },
];

export function LibrarySection({
  onNavigate,
  showContactCta = false,
  surface = 'slate',
}: LibrarySectionProps) {
  const isWhite = surface === 'white';
  const cardBg = isWhite ? 'bg-[#F8FAFC]/80' : 'bg-white';

  return (
    <section
      id="library"
      className={`border-t border-slate-200/70 py-14 sm:py-20 ${
        isWhite ? 'bg-white' : 'bg-[#F8FAFC]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase">
              School Library &amp; Reading Room
            </p>
            <h2 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight text-[#0F2557] sm:text-3xl lg:text-4xl">
              Well-Stocked Library for Focused Learning
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Situated inside our Punhana campus, the library nurtures daily reading habits,
              self-study discipline, and exam preparation for students across primary, middle, and
              senior secondary wings.
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('facilities')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#0F2557]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2557] transition-colors duration-150 hover:border-[#0F2557] hover:bg-[#0F2557] hover:text-white"
            >
              View All Facilities
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Main Split: Library Image + Structured Details */}
        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Library Photo */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-[#0F2557] shadow-sm sm:min-h-[360px]">
              <ImageWithFallback
                src={SCHOOL_IMAGES.library}
                alt="Inside the well-stocked library and reading room at The Beam Of Hope Sr. Sec. School"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1A3F]/92 via-[#0A1A3F]/50 to-transparent px-5 pt-14 pb-5 text-white">
                <p className="text-xs font-semibold text-[#F59E0B]">
                  {SCHOOL_INFO.shortName} Library
                </p>
                <p className="mt-0.5 text-sm font-semibold sm:text-base">
                  Quiet study tables, organized reference shelves &amp; sunlit reading room
                </p>
              </div>
            </div>
          </div>

          {/* Right: Complete Library Details */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {LIBRARY_DETAILS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`rounded-xl border border-slate-200 ${cardBg} p-5 shadow-xs transition-shadow duration-150 hover:shadow-md`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0F2557]">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quick Facts Strip */}
            <div className={`grid grid-cols-2 gap-4 rounded-xl border border-slate-200 ${cardBg} p-5 sm:grid-cols-4`}>
              {QUICK_FACTS.map((fact) => (
                <div key={fact.label}>
                  <p className="text-xs font-medium text-slate-500">{fact.label}</p>
                  <p className="mt-0.5 text-sm font-bold text-[#0F2557] tabular-nums">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Resource Highlights & Optional CTA */}
        <div className={`mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 ${cardBg} px-6 py-5 sm:flex-row sm:items-center`}>
          <div className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            <strong className="font-semibold text-[#0F2557]">Available for reference:</strong>{' '}
            HBSE sample papers · Subject atlases &amp; charts · Competitive exam GK books · Moral
            value storybooks · Daily Hindi &amp; English newspapers
          </div>
          {showContactCta && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#0F2557] transition-colors hover:bg-[#d97706] hover:text-white sm:text-sm"
            >
              Visit Campus &amp; Library
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
