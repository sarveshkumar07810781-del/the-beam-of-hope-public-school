import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, SCHOOL_INFO } from '../data/schoolData';

export function WhatsAppFloat() {
  const href = buildWhatsAppUrl(SCHOOL_INFO.defaultWhatsAppMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp for admission inquiry"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0F2557]/20 transition-transform duration-150 hover:scale-[1.03] hover:bg-[#15803D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-current" />
      <span className="hidden whitespace-nowrap sm:inline">WhatsApp Inquiry</span>
    </a>
  );
}
