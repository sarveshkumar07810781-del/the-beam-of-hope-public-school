import { ArrowRight, Phone, MonitorPlay, Cpu, BookOpen } from 'lucide-react';
import { Hero } from '../components/Hero';
import { LibrarySection } from '../components/LibrarySection';
import {
  ACADEMIC_WINGS,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
} from '../data/schoolData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId, defaultClass?: string) => void;
}

const FEATURED_FACILITIES = [
  {
    icon: MonitorPlay,
    title: 'Smart Classrooms (Digiboard)',
    description: 'Interactive digital boards make science, math, and language lessons clear and engaging.',
  },
  {
    icon: Cpu,
    title: 'Modern Computer Lab',
    description: 'Guided practical sessions build digital literacy, typing fluency, and foundational IT skills.',
  },
  {
    icon: BookOpen,
    title: 'Well-Stocked Library',
    description: 'Reference guides, textbooks, newspapers, and storybooks supporting daily reading habits.',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="page-enter">
      {/* Hero + 4 Trust Stats Cards */}
      <Hero onOpenAdmission={(cls) => onNavigate('contact', cls)} />

      {/* Brief Academics Overview */}
      <section className="border-t border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase">
                Academics · Classes 1st to 12th
              </p>
              <h2 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight text-[#0F2557] sm:text-3xl">
                Complete Schooling Across Four Dedicated Wings
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                From foundational literacy in Class 1 to specialized Arts, Commerce, and Science
                streams in Class 12 under HBSE guidance.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#0F2557]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2557] transition-colors duration-150 hover:border-[#0F2557] hover:bg-[#0F2557] hover:text-white"
            >
              Explore Academics
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMIC_WINGS.map((wing) => (
              <button
                key={wing.id}
                type="button"
                onClick={() => onNavigate('academics')}
                className="group flex h-full cursor-pointer flex-col rounded-xl border border-slate-200 bg-[#F8FAFC]/70 p-6 text-left transition-all duration-150 hover:border-[#0F2557]/35 hover:bg-white hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2557]"
              >
                <div className="flex w-full items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                    {wing.wingNumber}.
                  </span>
                  <span className="text-xs font-semibold text-[#D97706]">{wing.classes}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold tracking-tight text-[#0F2557]">
                  {wing.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {wing.summary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2557] group-hover:text-[#D97706]">
                  View subjects
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Brief Facilities Overview */}
      <section className="border-t border-slate-200/70 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#D97706] uppercase">
                  Campus Facilities
                </p>
                <h2 className="mt-2 text-2xl leading-tight font-extrabold tracking-tight text-[#0F2557] sm:text-3xl">
                  Safe, Clean &amp; Digitally Equipped Environment
                </h2>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  We combine smart teaching tools with safe drinking water, clean classrooms, and
                  a disciplined co-educational atmosphere for every child.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  {FEATURED_FACILITIES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-4 text-sm font-bold text-[#0F2557]">{item.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('facilities')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0F2557] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#193778]"
                >
                  Explore More Facilities
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#0F2557] transition-colors hover:text-[#D97706]"
                >
                  Read Our Story
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[260px] overflow-hidden rounded-xl border border-slate-200 bg-[#0F2557] shadow-sm">
                <ImageWithFallback
                  src={SCHOOL_IMAGES.computerLab}
                  alt="Students learning in the modern computer lab at The Beam Of Hope Sr. Sec. School"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0A1A3F]/90 via-[#0A1A3F]/45 to-transparent px-5 pt-12 pb-5 text-white">
                  <p className="text-xs font-semibold text-[#F59E0B]">Modern Computer Lab</p>
                  <p className="mt-0.5 text-sm font-semibold">
                    Teacher-guided digital learning for middle and senior classes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School Library Section (right before Admission & Contact CTA) */}
      <LibrarySection onNavigate={onNavigate} showContactCta surface="white" />

      {/* Quick Admission CTA Banner */}
      <section className="border-t border-slate-200/70 bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl bg-[#0F2557] p-8 text-white shadow-lg shadow-[#0F2557]/12 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
                Admissions Open · Session {SCHOOL_INFO.session}
              </p>
              <h2 className="mt-2 text-2xl leading-snug font-extrabold tracking-tight sm:text-3xl">
                Give Your Child a Strong Foundation in Punhana
              </h2>
              <p className="mt-2 text-sm text-white/80 sm:text-base">
                Admissions open for Classes 1st to 12th (Science, Commerce &amp; Arts). Visit our
                campus Monday to Saturday or submit an inquiry online.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0F2557] transition-colors hover:bg-[#fbbf24]"
              >
                Apply for Admission
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={`tel:+${SCHOOL_INFO.primaryPhoneRaw}`}
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" />
                <span className="tabular-nums">{SCHOOL_INFO.primaryPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
