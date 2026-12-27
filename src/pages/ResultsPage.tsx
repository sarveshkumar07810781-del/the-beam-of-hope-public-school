import { Award, Trophy, BookOpenCheck, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ACHIEVEMENT_HIGHLIGHTS, SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import type { PageId } from '../types';

interface ResultsPageProps {
  onNavigate: (page: PageId, defaultClass?: string) => void;
}

const BOARD_STREAMS = [
  {
    level: 'Class 12th Science',
    subjects: 'Physics · Chemistry · Mathematics / Biology',
    note: 'Structured practical exam guidance, concept revision, and mock board tests.',
  },
  {
    level: 'Class 12th Commerce',
    subjects: 'Accountancy · Business Studies · Economics',
    note: 'Numerical accuracy drills, case-study practice, and step-marking preparation.',
  },
  {
    level: 'Class 12th Arts / Humanities',
    subjects: 'History · Political Science · Geography · Sociology',
    note: 'Structured answer writing, map work, and current-affairs enrichment.',
  },
  {
    level: 'Class 10th Secondary Board',
    subjects: 'Mathematics · Science · Social Science · English · Hindi',
    note: 'Weekly chapter tests, previous-year HBSE papers, and personal doubt clearing.',
  },
];

export function ResultsPage({ onNavigate }: ResultsPageProps) {
  return (
    <div className="page-enter">
      <PageHeader
        currentLabel="Results"
        eyebrow="Academic Honors & Recognition"
        title="Board Results, Merit Honors & School Events"
        description="Celebrating steady academic progress, HBSE board preparation, prize distribution ceremonies, and student participation across every wing."
        onNavigate={onNavigate}
      />

      {/* Featured Prize Distribution Showcase */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-[#0F2557] shadow-sm sm:min-h-[340px]">
                <ImageWithFallback
                  src={SCHOOL_IMAGES.prizeCeremony}
                  alt="Annual prize distribution ceremony honoring students with trophies and merit shields"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1A3F]/90 via-[#0A1A3F]/45 to-transparent px-6 pt-12 pb-5 text-white">
                  <p className="text-xs font-semibold text-[#F59E0B]">
                    Annual Recognition Ceremony
                  </p>
                  <p className="mt-0.5 text-base font-bold">
                    Honoring Academic Rank-Holders &amp; Consistent Effort
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase">
                Student Achievements
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2557] sm:text-3xl">
                Celebrating Hard Work in Exams &amp; Beyond
              </h2>

              <div className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-[#F8FAFC] px-6 py-2">
                {ACHIEVEMENT_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="flex items-start gap-3.5 py-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                      <Award className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h3 className="text-[15px] font-bold text-[#0F2557]">{item.title}</h3>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="text-xs font-medium text-slate-500">{item.meta}</span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HBSE Board Preparation & Stream Results Focus */}
      <section className="border-t border-slate-200/70 bg-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase">
                HBSE Examination Readiness
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2557] sm:text-3xl">
                Board Classes &amp; Assessment Discipline
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('notices')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#0F2557]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2557] transition-colors hover:border-[#0F2557] hover:bg-[#0F2557] hover:text-white"
            >
              View Exam Notices
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BOARD_STREAMS.map((stream) => (
              <div
                key={stream.level}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#D97706]">
                  <BookOpenCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#0F2557]">{stream.level}</h3>
                <p className="mt-1 text-xs font-medium text-[#D97706]">{stream.subjects}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{stream.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#0F2557] p-7 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F59E0B] sm:flex">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-bold">
                  Join {SCHOOL_INFO.name} for Session {SCHOOL_INFO.session}
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  Admissions open for Class 1st to 12th. Speak with our faculty about board
                  preparation and stream selection.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', 'Class 11')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#F59E0B] px-5 py-2.5 text-sm font-bold text-[#0F2557] transition-colors hover:bg-[#fbbf24]"
            >
              Apply Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
