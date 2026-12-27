import { ChevronRight } from 'lucide-react';
import type { PageId } from '../types';

interface PageHeaderProps {
  currentLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  onNavigate: (page: PageId) => void;
}

export function PageHeader({
  currentLabel,
  eyebrow,
  title,
  description,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section className="border-b border-[#0F2557]/10 bg-gradient-to-br from-[#0F2557] via-[#132d68] to-[#0A1A3F] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer transition-colors hover:text-[#F59E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5 text-white/40" aria-hidden="true" />
          <span className="font-medium text-[#F59E0B]">{currentLabel}</span>
        </nav>

        <p className="mt-4 text-xs font-semibold tracking-wider text-[#F59E0B] uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl text-[clamp(1.9rem,3.6vw,2.85rem)] leading-[1.12] font-extrabold tracking-tight text-white">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
