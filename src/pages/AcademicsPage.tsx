import { ArrowRight, Check } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ACADEMIC_WINGS } from '../data/schoolData';
import type { PageId } from '../types';

interface AcademicsPageProps {
  onNavigate: (page: PageId, defaultClass?: string) => void;
}

export function AcademicsPage({ onNavigate }: AcademicsPageProps) {
  return (
    <div className="page-enter">
      <PageHeader
        currentLabel="Academics"
        eyebrow="Classes 1st to 12th · HBSE Curriculum"
        title="Academic Programs & Dedicated Wings"
        description="Structured learning from foundational primary education through Senior Secondary streams in Arts, Commerce, and Science."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          {ACADEMIC_WINGS.map((wing) => (
            <article
              key={wing.id}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow duration-150 hover:shadow-md sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                {/* Left Wing Summary */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs font-semibold">
                    <span className="font-mono text-slate-400 tabular-nums">
                      Wing {wing.wingNumber}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span className="text-[#D97706]">{wing.classes}</span>
                  </div>

                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0F2557] sm:text-[26px]">
                    {wing.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {wing.summary}
                  </p>

                  <p className="mt-4 text-xs font-medium text-slate-500 sm:text-sm">
                    <strong className="font-semibold text-[#0F2557]">Assessment approach:</strong>{' '}
                    {wing.assessmentNote}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {wing.focusAreas.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/20 text-[#0F2557]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Subjects / Streams + CTA */}
                <div className="flex flex-col justify-between gap-6 border-t border-slate-100 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      {wing.streams ? 'Available Streams (Class 11–12)' : 'Subjects Taught'}
                    </p>

                    {wing.streams ? (
                      <div className="mt-3 divide-y divide-slate-100 rounded-lg border border-slate-200 bg-[#F8FAFC] px-4">
                        {wing.streams.map((stream) => (
                          <div key={stream.name} className="py-3">
                            <p className="text-sm font-bold text-[#0F2557]">{stream.name}</p>
                            <p className="mt-0.5 text-xs text-slate-600">{stream.subjects}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {wing.subjects.map((subj) => (
                          <span
                            key={subj}
                            className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F2557]"
                          >
                            {subj}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', wing.defaultClassValue)}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0F2557] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#193778] sm:w-auto"
                    >
                      Apply for {wing.title}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
