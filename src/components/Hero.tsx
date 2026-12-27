import { Phone, ArrowRight } from 'lucide-react';
import { SCHOOL_IMAGES, SCHOOL_INFO, TRUST_STATS } from '../data/schoolData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroProps {
  onOpenAdmission: (defaultClass?: string) => void;
}

export function Hero({ onOpenAdmission }: HeroProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-white pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split Hero Content */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#0F2557]/75 sm:text-sm">
              Punhana, District Nuh, Haryana · Est. {SCHOOL_INFO.established} · UDISE{' '}
              <span className="font-mono tabular-nums">{SCHOOL_INFO.udise}</span>
            </p>

            <h1 className="mt-4 text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.1] font-extrabold tracking-tight text-[#0F2557]">
              Shaping Bright Futures &amp; Academic Excellence in Punhana
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Recognized Co-Educational Senior Secondary School (Class 1st to 12th) | Affiliated to
              HBSE | Quality Education Since 2017.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenAdmission()}
                className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0F2557] shadow-sm transition-colors duration-150 hover:bg-[#d97706] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2557] sm:text-[15px]"
              >
                Apply for Admission
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={`tel:+${SCHOOL_INFO.primaryPhoneRaw}`}
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#0F2557]/25 bg-white px-6 py-3 text-sm font-semibold text-[#0F2557] transition-colors duration-150 hover:border-[#0F2557] hover:bg-[#0F2557] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2557] sm:text-[15px]"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span className="tabular-nums">Call Us: {SCHOOL_INFO.primaryPhone}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span>Classes 1–12 Co-Ed</span>
              <span aria-hidden="true">·</span>
              <span>Science, Commerce &amp; Arts</span>
              <span aria-hidden="true">·</span>
              <span>Mon–Sat, 8:00 AM – 2:00 PM</span>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="relative lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200/80 bg-[#0F2557] shadow-lg shadow-[#0F2557]/10 sm:min-h-[380px] lg:min-h-[420px]">
              <ImageWithFallback
                src={SCHOOL_IMAGES.heroClassroom}
                alt="Students learning attentively with their teacher inside a bright classroom at The Beam Of Hope Sr. Sec. School"
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1A3F]/90 via-[#0A1A3F]/45 to-transparent px-5 pt-12 pb-5 text-white">
                <p className="text-sm font-semibold tracking-tight sm:text-base">
                  Focused Classrooms &amp; Personal Mentorship
                </p>
                <p className="mt-0.5 text-xs text-white/80">
                  Bassdalla / Village Mubarikpur · Block Punhana, Nuh
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Trust Stats Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {TRUST_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm transition-shadow duration-150 hover:shadow-md sm:p-6"
            >
              <p className="tabular-nums text-2xl font-extrabold tracking-tight text-[#0F2557] sm:text-[26px]">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{stat.label}</p>
              <p className="mt-0.5 text-xs text-slate-500">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
