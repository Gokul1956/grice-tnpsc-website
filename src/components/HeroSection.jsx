import { useState } from 'react';
import {
  Award,
  Wallet,
  CalendarDays,
  MapPin,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import {
  INSTITUTE,
  COURSES,
  TRUST_BADGES,
  validateIndianPhone,
  buildWhatsAppUrl,
} from '../data/institute';

const BADGE_ICONS = [Award, Wallet, CalendarDays, MapPin];

export default function HeroSection({ onRequestCallback, onQuickSubmit }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(COURSES[0].value);
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const phoneCheck = validateIndianPhone(phone);

  const handlePhoneChange = (e) => {
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(cleaned);
    if (!touched && cleaned.length > 0) setTouched(true);
    if (error) setError('');
  };

  const handleQuickFormSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!phoneCheck.valid) {
      setError(phoneCheck.error);
      return;
    }

    const record = onQuickSubmit({
      name: trimmedName,
      phone: phoneCheck.digits,
      course,
      medium: 'Tamil',
      preferredTime: 'Evening',
      source: 'Hero Quick Card',
    });

    setSubmittedRecord(record);
    setName('');
    setPhone('');
    setTouched(false);
    setError('');
  };

  return (
    <section
      id="top"
      className="relative overflow-x-clip bg-[#0F2A4A] hero-pattern text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            {/* Eyebrow */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4A017]/40 bg-[#D4A017]/12 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#F6D678] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#D4A017]" aria-hidden="true" />
              <span>{INSTITUTE.fullName}</span>
            </div>

            {/* Tamil Tagline */}
            <p className="font-tamil mt-6 text-xl font-bold tracking-tight text-[#F6D678] sm:text-2xl lg:text-[26px]">
              {INSTITUTE.tamilTagline}
            </p>

            {/* Primary Headline */}
            <h1 className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
              20+ Years of Excellence in{' '}
              <span className="text-[#D4A017]">TNPSC Coaching</span> at Affordable Fees
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200/95 sm:text-lg">
              Focused offline weekend classroom coaching in{' '}
              <strong className="font-semibold text-white">{INSTITUTE.location}</strong> for{' '}
              <strong className="font-semibold text-white">TNPSC Group 2 &amp; 2A</strong> and{' '}
              <strong className="font-semibold text-white">Group 4 &amp; VAO</strong> — mentored by{' '}
              <span className="text-[#F6D678]">{INSTITUTE.leadFaculty.name} ({INSTITUTE.leadFaculty.role})</span>.
            </p>

            {/* Primary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => onRequestCallback()}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D4A017] px-6 py-3.5 text-sm font-bold text-[#0F2A4A] shadow-lg shadow-black/20 transition-all hover:bg-[#E2B029] hover:shadow-xl active:scale-[0.98] sm:text-base"
              >
                <PhoneCall className="h-4 w-4 sm:h-5 sm:w-5" />
                <span>Request a Callback</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={INSTITUTE.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#25D366]/60 hover:bg-[#25D366]/20 sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366] sm:h-5 sm:w-5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Weekend Highlight Line */}
            <div className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm">
              <Clock className="h-4 w-4 shrink-0 text-[#D4A017]" />
              <span>
                {INSTITUTE.scheduleMode}: {INSTITUTE.scheduleDays}, {INSTITUTE.scheduleTime}
              </span>
            </div>

            {/* Trust Badges Grid */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
              {TRUST_BADGES.map((badge, index) => {
                const Icon = BADGE_ICONS[index];
                return (
                  <div
                    key={badge.label}
                    className="rounded-xl border border-white/12 bg-white/[0.06] p-3.5 backdrop-blur-sm transition-colors hover:border-[#D4A017]/40 hover:bg-white/[0.1]"
                  >
                    <Icon className="h-5 w-5 text-[#D4A017]" />
                    <div className="mt-2 text-xs font-bold leading-snug text-white sm:text-[13px]">
                      {badge.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-300/90">{badge.sub}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Compact Quick Callback Card (Desktop + clean stacked mobile) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="rounded-2xl border border-white/15 bg-white p-6 text-[#0F2A4A] shadow-2xl shadow-black/30 xl:p-7">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-[#FDF6E2] px-3 py-1 text-xs font-bold text-[#9A6F05]">
                    Quick Callback
                  </span>
                  <h2 className="mt-2.5 text-xl font-extrabold tracking-tight text-[#0F2A4A]">
                    Talk to GRICE Admissions
                  </h2>
                  <p className="mt-1 text-sm text-[#4A607A]">
                    Get weekend batch details &amp; fee structure on call or WhatsApp.
                  </p>
                </div>
              </div>

              {submittedRecord ? (
                <div className="animate-fade-slide mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-sm font-bold text-emerald-900">
                        Thank you, {submittedRecord.name}!
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                        Your callback request for <strong>{submittedRecord.course}</strong> is ready. Send it on WhatsApp below for a quick callback.
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      href={buildWhatsAppUrl({ ...submittedRecord, isQuick: true })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1DA851]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Details on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="cursor-pointer rounded-lg py-1.5 text-xs font-semibold text-[#0F2A4A]/75 hover:text-[#0F2A4A]"
                    >
                      Submit another quick request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickFormSubmit} className="mt-5 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="hero-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0F2A4A]/80"
                    >
                      Full Name
                    </label>
                    <input
                      id="hero-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="e.g., Karthik Raja"
                      autoComplete="name"
                      className="w-full rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] px-3.5 py-2.5 text-sm font-medium text-[#0F2A4A] placeholder-[#7B8FA6] transition-colors focus:border-[#0F2A4A] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-phone"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0F2A4A]/80"
                    >
                      10-Digit Mobile Number
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#4A607A]">
                        +91
                      </span>
                      <input
                        id="hero-phone"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        value={phone}
                        onChange={handlePhoneChange}
                        onBlur={() => setTouched(true)}
                        placeholder="9952150505"
                        autoComplete="tel-national"
                        className={`w-full rounded-xl border bg-[#F4F7FB] py-2.5 pl-12 pr-9 text-sm font-medium text-[#0F2A4A] placeholder-[#7B8FA6] transition-colors focus:bg-white focus:outline-none ${
                          touched && phone.length > 0
                            ? phoneCheck.valid
                              ? 'border-emerald-500 focus:border-emerald-600'
                              : 'border-red-400 focus:border-red-500'
                            : 'border-[#DCE5F0] focus:border-[#0F2A4A]'
                        }`}
                      />
                      {touched && phone.length > 0 && (
                        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                          {phoneCheck.valid ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-red-500" />
                          )}
                        </span>
                      )}
                    </div>
                    {touched && phone.length > 0 && !phoneCheck.valid && (
                      <p className="mt-1 text-xs font-medium text-red-600">{phoneCheck.error}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="hero-course"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0F2A4A]/80"
                    >
                      Interested Course
                    </label>
                    <select
                      id="hero-course"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full cursor-pointer rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] px-3.5 py-2.5 text-sm font-medium text-[#0F2A4A] transition-colors focus:border-[#0F2A4A] focus:bg-white focus:outline-none"
                    >
                      {COURSES.map((item) => (
                        <option key={item.id} value={item.value}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#173A63] hover:shadow-md active:scale-[0.98]"
                  >
                    <PhoneCall className="h-4 w-4 text-[#D4A017]" />
                    <span>Request Free Callback</span>
                  </button>

                  <p className="text-center text-xs text-[#5B7088]">
                    Prefer choosing medium &amp; call time?{' '}
                    <button
                      type="button"
                      onClick={() => onRequestCallback(course)}
                      className="cursor-pointer font-bold text-[#0F2A4A] underline decoration-[#D4A017] underline-offset-2 hover:text-[#173A63]"
                    >
                      Open full form
                    </button>
                  </p>
                </form>
              )}

              <div className="mt-5 flex items-center justify-between border-t border-[#DCE5F0] pt-4 text-xs text-[#4A607A]">
                <span>Direct Helpline</span>
                <a
                  href={INSTITUTE.phoneHref}
                  className="font-bold text-[#0F2A4A] hover:text-[#BA8B10]"
                >
                  {INSTITUTE.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp bottom curve divider */}
      <div className="h-6 bg-gradient-to-b from-transparent to-[#091B30]/20" aria-hidden="true" />
    </section>
  );
}
