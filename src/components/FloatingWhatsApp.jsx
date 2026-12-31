import { MessageCircle } from 'lucide-react';
import { INSTITUTE } from '../data/institute';

export default function FloatingWhatsApp() {
  return (
    <a
      href={INSTITUTE.whatsappBaseUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with GRICE on WhatsApp at ${INSTITUTE.phoneDisplay}`}
      className="group fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-black/25 transition-all duration-200 hover:scale-105 hover:bg-[#1DA851] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A017] sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5"
    >
      <MessageCircle className="h-5 w-5 shrink-0 fill-white/15" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
