import { PhoneCall, Mail, MapPin, Clock, MessageCircle, ClipboardList } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { INSTITUTE } from '../data/institute';

const QUICK_LINKS = [
  { href: '#courses', label: 'Courses (Group 2, 2A, 4 & VAO)' },
  { href: '#faculty', label: 'Faculty & Institute Story' },
  { href: '#schedule', label: 'Weekend Schedule' },
  { href: '#why-grice', label: 'Why Choose GRICE' },
  { href: '#contact', label: 'Request Callback' },
];

export default function Footer({ savedCount, onOpenDrawer }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#091B30] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <BrandLogo variant="light" />
            <h3 className="mt-4 text-base font-bold text-white">{INSTITUTE.fullName}</h3>
            <p className="font-tamil mt-2 text-sm font-semibold text-[#F6D678]">
              {INSTITUTE.tamilTagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {INSTITUTE.englishTagline}. Founded by {INSTITUTE.founders}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4A017]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-slate-300 transition-colors hover:text-[#F6D678]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenDrawer}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-[#F6D678]"
                >
                  <ClipboardList className="h-3.5 w-3.5 text-[#D4A017]" />
                  <span>Saved Callbacks ({savedCount})</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4A017]">
              Contact &amp; Timings
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]" />
                <span>{INSTITUTE.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]" />
                <a href={INSTITUTE.phoneHref} className="font-semibold text-white hover:text-[#F6D678]">
                  {INSTITUTE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href={INSTITUTE.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F6D678]"
                >
                  WhatsApp: {INSTITUTE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]" />
                <a href={INSTITUTE.emailHref} className="break-all hover:text-[#F6D678]">
                  {INSTITUTE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]" />
                <span>
                  {INSTITUTE.scheduleMode}: {INSTITUTE.scheduleDays}, {INSTITUTE.scheduleTime}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {year} GRICE — {INSTITUTE.fullName}. All rights reserved.
          </p>
          <p>Melur, Madurai, Tamil Nadu</p>
        </div>
      </div>
    </footer>
  );
}
