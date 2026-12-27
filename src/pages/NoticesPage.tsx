import { useState, useEffect } from 'react';
import { Bell, ChevronRight, X, ArrowRight, Trophy } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  NOTICES,
  SCHOOL_INFO,
  type NoticeCategory,
  type NoticeItem,
} from '../data/schoolData';
import type { PageId } from '../types';

interface NoticesPageProps {
  onNavigate: (page: PageId) => void;
}

const FILTER_TABS: NoticeCategory[] = ['All', 'Admissions', 'Exams', 'Events'];

export function NoticesPage({ onNavigate }: NoticesPageProps) {
  const [activeCategory, setActiveCategory] = useState<NoticeCategory>('All');
  const [activeNotice, setActiveNotice] = useState<NoticeItem | null>(null);

  const visibleNotices =
    activeCategory === 'All'
      ? NOTICES
      : NOTICES.filter((notice) => notice.category === activeCategory);

  useEffect(() => {
    if (!activeNotice) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveNotice(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeNotice]);

  return (
    <div className="page-enter">
      <PageHeader
        currentLabel="Notices"
        eyebrow="Official School Notice Board"
        title="Latest Notices, Exam Schedules & Circulars"
        description="Important announcements for parents and students regarding admissions, annual examinations, parent–teacher meetings, and school events."
        onNavigate={onNavigate}
      />

      <section className="bg-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Notice Board Main Column */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2557] text-[#F59E0B]">
                    <Bell className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-lg font-bold text-[#0F2557]">Active Circulars</h2>
                    <p className="text-xs text-slate-500">Click any notice to read full details</p>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter notices by category"
                  className="flex items-center gap-1 rounded-lg bg-slate-100 p-1"
                >
                  {FILTER_TABS.map((tab) => {
                    const isActive = activeCategory === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(tab)}
                        className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                          isActive
                            ? 'bg-white text-[#0F2557] shadow-sm'
                            : 'text-slate-600 hover:text-[#0F2557]'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-2 divide-y divide-slate-100">
                {visibleNotices.map((notice) => (
                  <button
                    key={notice.id}
                    type="button"
                    onClick={() => setActiveNotice(notice)}
                    className="group flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left transition-colors hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2557]"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span
                          className={
                            notice.isUrgent
                              ? 'font-bold text-[#D97706]'
                              : 'font-semibold text-[#0F2557]'
                          }
                        >
                          {notice.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{notice.date}</span>
                      </div>
                      <h3 className="mt-1.5 text-base font-bold text-[#0F2557] group-hover:text-[#193778]">
                        {notice.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {notice.summary}
                      </p>
                    </div>
                    <ChevronRight className="mt-6 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0F2557]" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Sidebar: Quick Help & Link to Results */}
            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F59E0B]/15 text-[#D97706]">
                  <Trophy className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#0F2557]">
                  Board Results &amp; Events
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Explore our HBSE board preparation highlights, prize distribution ceremony, and
                  student recognition.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('results')}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0F2557] hover:text-[#D97706]"
                >
                  Open Results Page
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="rounded-xl bg-[#0F2557] p-6 text-white">
                <p className="text-xs font-semibold text-[#F59E0B]">
                  Office Help Desk · Session {SCHOOL_INFO.session}
                </p>
                <h3 className="mt-1.5 text-lg font-bold">Need Clarification on a Notice?</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Call our office during school hours ({SCHOOL_INFO.timings}) or visit the
                  Admission &amp; Contact page.
                </p>
                <div className="mt-4 space-y-2 text-sm font-semibold tabular-nums">
                  <a
                    href={`tel:+${SCHOOL_INFO.primaryPhoneRaw}`}
                    className="block text-[#F59E0B] hover:underline"
                  >
                    {SCHOOL_INFO.primaryPhone}
                  </a>
                  <a
                    href={`tel:+${SCHOOL_INFO.secondaryPhoneRaw}`}
                    className="block text-white/90 hover:text-[#F59E0B]"
                  >
                    {SCHOOL_INFO.secondaryPhone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#0F2557] transition-colors hover:bg-[#fbbf24]"
                >
                  Go to Contact &amp; Admission
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Detail Modal */}
      {activeNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1A3F]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="notice-modal-title"
          onClick={() => setActiveNotice(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#D97706]">
                  {activeNotice.category} · {activeNotice.date}
                </p>
                <h3
                  id="notice-modal-title"
                  className="mt-1 text-xl font-bold tracking-tight text-[#0F2557]"
                >
                  {activeNotice.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                aria-label="Close notice details"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0F2557]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">{activeNotice.details}</p>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setActiveNotice(null)}
                className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Close
              </button>
              {activeNotice.category === 'Admissions' && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveNotice(null);
                    onNavigate('contact');
                  }}
                  className="cursor-pointer rounded-lg bg-[#F59E0B] px-5 py-2 text-sm font-bold text-[#0F2557] transition-colors hover:bg-[#d97706] hover:text-white"
                >
                  Apply Now
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
