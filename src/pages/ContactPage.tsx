import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AdmissionForm } from '../components/AdmissionForm';
import { LibrarySection } from '../components/LibrarySection';
import { SCHOOL_INFO } from '../data/schoolData';
import type { PageId } from '../types';

interface ContactPageProps {
  defaultClass: string;
  onNavigate: (page: PageId) => void;
}

export function ContactPage({ defaultClass, onNavigate }: ContactPageProps) {
  return (
    <div className="page-enter">
      <PageHeader
        currentLabel="Contact & Admission"
        eyebrow={`Admissions Open · Session ${SCHOOL_INFO.session}`}
        title="Contact & Admission Inquiry"
        description="Submit your child’s admission inquiry below or visit our campus in Punhana, District Nuh, Monday through Saturday."
        onNavigate={onNavigate}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Campus Details + Map */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-sm font-bold text-[#0F2557]">Campus Address</h2>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {SCHOOL_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-sm font-bold text-[#0F2557]">Contact Numbers</h2>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                        <a
                          href={`tel:+${SCHOOL_INFO.primaryPhoneRaw}`}
                          className="font-semibold text-[#0F2557] tabular-nums underline decoration-[#F59E0B] underline-offset-4 hover:text-[#193778]"
                        >
                          {SCHOOL_INFO.primaryPhone}
                        </a>
                        <a
                          href={`tel:+${SCHOOL_INFO.secondaryPhoneRaw}`}
                          className="font-semibold text-[#0F2557] tabular-nums underline decoration-[#F59E0B] underline-offset-4 hover:text-[#193778]"
                        >
                          {SCHOOL_INFO.secondaryPhone}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-sm font-bold text-[#0F2557]">School Timings</h2>
                      <p className="mt-1 text-sm text-slate-600">{SCHOOL_INFO.timings}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded Punhana Map */}
              <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
                <div className="relative min-h-[260px] flex-1">
                  <iframe
                    title="Location map for Punhana, District Nuh, Haryana"
                    src={SCHOOL_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[260px] w-full border-0"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3 text-xs">
                  <span className="font-medium text-slate-600">
                    Block Punhana, District Nuh (Mewat) – 122508
                  </span>
                  <a
                    href={SCHOOL_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-[#0F2557] hover:text-[#D97706]"
                  >
                    Open Map
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Full Admission Inquiry Form */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-md shadow-[#0F2557]/5 sm:p-8 lg:col-span-6">
              <div className="mb-6 border-b border-slate-100 pb-4">
                <p className="text-xs font-semibold text-[#D97706]">
                  Admission Inquiry Form · {SCHOOL_INFO.session}
                </p>
                <h2 className="mt-1 text-xl font-bold tracking-tight text-[#0F2557] sm:text-2xl">
                  Apply for Classes 1st to 12th
                </h2>
              </div>

              <AdmissionForm defaultClass={defaultClass} idPrefix="page-inquiry" />
            </div>
          </div>
        </div>
      </section>

      <LibrarySection onNavigate={onNavigate} />
    </div>
  );
}
