import { ArrowRight, Target, Eye, BookOpenCheck, ShieldCheck, Compass } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { SCHOOL_IMAGES, SCHOOL_INFO } from '../data/schoolData';
import type { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const PILLARS = [
  {
    icon: BookOpenCheck,
    title: 'HBSE-Aligned Rigor',
    text: 'Structured syllabus planning, weekly assessments, and steady board exam readiness from primary to senior secondary.',
  },
  {
    icon: Compass,
    title: 'Values & Discipline',
    text: 'Respect for elders, punctuality, moral education, and balanced daily habits that shape responsible citizens.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Co-Ed Culture',
    text: 'A closely supervised campus serving families across Bassdalla, Village Mubarikpur, Punhana, and Nuh since 2017.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="page-enter">
      <PageHeader
        currentLabel="About Us"
        eyebrow={`Established ${SCHOOL_INFO.established} · Punhana, Nuh`}
        title="Dedicated to Disciplined, Value-Based Education"
        description="Learn about our school journey in Bassdalla / Village Mubarikpur, our HBSE recognition, and the educators guiding every student from Class 1 to 12."
        onNavigate={onNavigate}
      />

      {/* History & Affiliation Grid */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-[#0F2557] shadow-sm sm:min-h-[360px]">
                <ImageWithFallback
                  src={SCHOOL_IMAGES.library}
                  alt="Well-stocked library at The Beam Of Hope Sr. Sec. School"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1A3F]/90 via-[#0A1A3F]/45 to-transparent px-5 pt-12 pb-5 text-white">
                  <p className="text-xs font-semibold text-[#F59E0B]">
                    Since {SCHOOL_INFO.established} · Punhana, Haryana
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    A quiet, disciplined atmosphere for focused academic growth
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase">
                Our Story &amp; Recognition
              </p>
              <h2 className="mt-2 text-3xl leading-tight font-extrabold tracking-tight text-[#0F2557]">
                Serving Families of Punhana Since 2017
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Founded in <strong className="font-semibold text-[#0F2557]">2017</strong> at 17K,
                Bassdalla / Village Mubarikpur, Block Punhana, District Nuh (Mewat),{' '}
                <strong className="font-semibold text-[#0F2557]">{SCHOOL_INFO.name}</strong> was
                established with a singular purpose: to ensure children in our region receive
                reliable, modern, and character-driven senior secondary education without leaving
                their community.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Over the years, we have grown into a trusted co-educational institution covering{' '}
                <strong className="font-semibold text-[#0F2557]">Classes 1st to 12th</strong>{' '}
                with dedicated faculty, smart digital classrooms, a computer lab, and Arts,
                Commerce, and Science streams tailored for Haryana State Board (HBSE) success.
              </p>

              {/* Official School Credentials Strip */}
              <div className="mt-7 grid gap-4 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">UDISE Code</p>
                  <p className="mt-1 font-mono text-base font-bold text-[#0F2557] tabular-nums">
                    {SCHOOL_INFO.udise}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Board Affiliation</p>
                  <p className="mt-1 text-base font-bold text-[#0F2557]">
                    HBSE (Haryana Board)
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Campus Type</p>
                  <p className="mt-1 text-base font-bold text-[#0F2557]">
                    Co-Ed · Class 1–12
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-slate-200/70 bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-xs">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#0F2557]">Our Mission</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                To provide accessible, disciplined, and conceptually strong education from Class 1
                to 12—combining classroom rigor, modern smart tools, and moral values so every
                student builds the confidence to excel in board examinations and life beyond school.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-xs">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                <Eye className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#0F2557]">Our Vision</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                To stand as Punhana’s most trusted beacon of academic integrity and holistic
                development—empowering young learners across Nuh district with knowledge,
                discipline, practical digital readiness, and deep respect for society.
              </p>
            </div>
          </div>

          {/* Core Pillars */}
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="rounded-xl border border-slate-200 bg-white p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2557]/8 text-[#0F2557]">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#0F2557]">{pillar.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="border-t border-slate-200/70 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-10">
            <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase">
              From the Principal’s Desk
            </p>
            <div className="mt-4 flex items-start gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="shrink-0 font-serif text-6xl leading-none font-bold text-[#F59E0B] select-none"
              >
                “
              </span>
              <div>
                <blockquote className="font-serif text-lg leading-relaxed text-[#0F2557] italic sm:text-xl">
                  Every child carries unique potential waiting for the right guidance. At The Beam
                  Of Hope, our teachers work closely with parents to build strong academic habits,
                  moral character, and the confidence to step forward into a bright future. We
                  welcome every family seeking honest effort and lasting values in education.
                </blockquote>
                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
                  <span className="font-bold text-[#0F2557]">Principal</span>
                  <span aria-hidden="true">·</span>
                  <span>{SCHOOL_INFO.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>Punhana, District Nuh</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0F2557] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#193778]"
            >
              Explore Our Academics
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-3 text-sm font-bold text-[#0F2557] transition-colors hover:bg-[#d97706] hover:text-white"
            >
              Book a Campus Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
