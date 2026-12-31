import { useState, useEffect, useRef } from 'react';
import {
  PhoneCall,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  ClipboardList,
  RotateCcw,
} from 'lucide-react';
import {
  INSTITUTE,
  COURSES,
  MEDIUM_OPTIONS,
  TIME_OPTIONS,
  validateIndianPhone,
  buildWhatsAppUrl,
} from '../data/institute';

export default function CallbackFormSection({
  preselectedCourse,
  selectionSignal,
  savedCount,
  onSaveRequest,
  onOpenDrawer,
}) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(COURSES[0].value);
  const [medium, setMedium] = useState('Tamil');
  const [preferredTime, setPreferredTime] = useState('Evening');

  const [nameTouched, setNameTouched] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const nameInputRef = useRef(null);

  // Sync course pre-selection from Courses cards or Hero quick link
  useEffect(() => {
    if (preselectedCourse) {
      setCourse(preselectedCourse);
      setSubmittedRecord(null);
    }
    if (selectionSignal > 0) {
      const timer = setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [preselectedCourse, selectionSignal]);

  const phoneCheck = validateIndianPhone(phone);
  const isNameValid = fullName.trim().length >= 2;

  const handlePhoneChange = (e) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
    setPhone(digits);
    if (!phoneTouched && digits.length > 0) setPhoneTouched(true);
    if (formError) setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setNameTouched(true);
    setPhoneTouched(true);

    if (!isNameValid) {
      setFormError('Please enter your full name (at least 2 characters).');
      nameInputRef.current?.focus();
      return;
    }

    if (!phoneCheck.valid) {
      setFormError(phoneCheck.error);
      return;
    }

    const newRecord = onSaveRequest({
      name: fullName.trim(),
      phone: phoneCheck.digits,
      course,
      medium,
      preferredTime,
      source: 'Main Form',
    });

    setSubmittedRecord(newRecord);
    setFormError('');
    setFullName('');
    setPhone('');
    setNameTouched(false);
    setPhoneTouched(false);
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Contact Info & Admin Toggle */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF6E2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#9A6F05]">
              <PhoneCall className="h-3.5 w-3.5" />
              Get In Touch
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl">
              Request a Callback Today
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A607A] sm:text-base">
              Share your preferred course, medium, and callback window. Our Melur team will reach
              out with upcoming weekend batch details and fee information.
            </p>

            {/* Contact Details Card */}
            <div className="mt-7 space-y-4 rounded-2xl border border-[#DCE5F0] bg-[#F4F7FB] p-6">
              <a
                href={INSTITUTE.phoneHref}
                className="flex items-start gap-3.5 rounded-xl p-2 -m-2 transition-colors hover:bg-white"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2A4A] text-[#D4A017]">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-[#5B7088]">
                    Phone &amp; Call Helpline
                  </div>
                  <div className="text-base font-extrabold text-[#0F2A4A]">
                    {INSTITUTE.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={INSTITUTE.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 rounded-xl p-2 -m-2 transition-colors hover:bg-white"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-[#5B7088]">
                    WhatsApp Chat
                  </div>
                  <div className="text-base font-extrabold text-[#0F2A4A]">
                    {INSTITUTE.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={INSTITUTE.emailHref}
                className="flex items-start gap-3.5 rounded-xl p-2 -m-2 transition-colors hover:bg-white"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2A4A] text-[#D4A017]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wide text-[#5B7088]">
                    Email
                  </div>
                  <div className="break-all text-sm font-bold text-[#0F2A4A] sm:text-base">
                    {INSTITUTE.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-3.5 pt-1">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F2A4A] ring-1 ring-[#DCE5F0]">
                  <MapPin className="h-5 w-5 text-[#D4A017]" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-[#5B7088]">
                    Location
                  </div>
                  <div className="text-sm font-bold text-[#0F2A4A]">{INSTITUTE.location}</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-1">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0F2A4A] ring-1 ring-[#DCE5F0]">
                  <Clock className="h-5 w-5 text-[#D4A017]" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-[#5B7088]">
                    Class Timings
                  </div>
                  <div className="text-sm font-bold text-[#0F2A4A]">
                    {INSTITUTE.scheduleDays}, {INSTITUTE.scheduleTime}
                  </div>
                </div>
              </div>
            </div>

            {/* Admin Drawer Toggle */}
            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenDrawer}
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#DCE5F0] bg-white px-4 py-3 text-left shadow-sm transition-all hover:border-[#0F2A4A]/40 hover:bg-[#F4F7FB]"
              >
                <span className="inline-flex items-center gap-2.5 text-sm font-bold text-[#0F2A4A]">
                  <ClipboardList className="h-4 w-4 text-[#D4A017]" />
                  <span>Recent Callback Requests</span>
                </span>
                <span className="inline-flex min-w-[2rem] items-center justify-center rounded-full bg-[#0F2A4A] px-2 py-0.5 text-xs font-extrabold text-white">
                  {savedCount}
                </span>
              </button>
              <p className="mt-1.5 text-xs text-[#5B7088]">
                Local admin panel storing submissions saved in this browser.
              </p>
            </div>
          </div>

          {/* Right Main Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-xl shadow-[#0F2A4A]/[0.06] sm:p-8 lg:p-10">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5F0] pb-5">
                <div>
                  <h3 className="text-xl font-extrabold text-[#0F2A4A] sm:text-2xl">
                    Student Callback Form
                  </h3>
                  <p className="mt-1 text-sm text-[#4A607A]">
                    Takes less than 30 seconds · No spam, direct institute guidance.
                  </p>
                </div>
                <span className="rounded-full bg-[#FDF6E2] px-3 py-1 text-xs font-bold text-[#9A6F05]">
                  Free Counseling
                </span>
              </div>

              {submittedRecord ? (
                <div className="animate-fade-slide space-y-6">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                        <CheckCircle2 className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-extrabold text-emerald-950">
                          Callback Request Received!
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-emerald-900">
                          Thank you, <strong>{submittedRecord.name}</strong>. Your enquiry has been
                          saved locally and you can instantly send these exact details to our
                          WhatsApp desk below.
                        </p>
                      </div>
                    </div>

                    <dl className="mt-5 grid gap-3 rounded-xl border border-emerald-200/80 bg-white/80 p-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wide text-[#5B7088]">
                          Full Name
                        </dt>
                        <dd className="mt-0.5 font-bold text-[#0F2A4A]">{submittedRecord.name}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wide text-[#5B7088]">
                          Mobile Number
                        </dt>
                        <dd className="mt-0.5 font-bold text-[#0F2A4A]">
                          +91 {submittedRecord.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wide text-[#5B7088]">
                          Selected Course
                        </dt>
                        <dd className="mt-0.5 font-bold text-[#0F2A4A]">
                          {submittedRecord.course}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wide text-[#5B7088]">
                          Medium &amp; Call Time
                        </dt>
                        <dd className="mt-0.5 font-bold text-[#0F2A4A]">
                          {submittedRecord.medium} · {submittedRecord.preferredTime}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(submittedRecord)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1DA851] hover:shadow-lg sm:text-base"
                    >
                      <MessageCircle className="h-5 w-5" />
                      <span>Send Details on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] px-5 py-3.5 text-sm font-bold text-[#0F2A4A] transition-colors hover:bg-[#E8EEF6]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>New Request</span>
                    </button>
                  </div>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={onOpenDrawer}
                      className="cursor-pointer text-xs font-bold text-[#0F2A4A] underline decoration-[#D4A017] underline-offset-4 hover:text-[#173A63]"
                    >
                      View in Recent Callback Requests ({savedCount})
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Full Name + Phone */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cb-name"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0F2A4A]"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="cb-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        onBlur={() => setNameTouched(true)}
                        placeholder="Enter your full name"
                        autoComplete="name"
                        className={`w-full rounded-xl border bg-[#F4F7FB] px-4 py-3 text-sm font-medium text-[#0F2A4A] placeholder-[#7B8FA6] transition-colors focus:bg-white focus:outline-none ${
                          nameTouched && !isNameValid
                            ? 'border-red-400 focus:border-red-500'
                            : 'border-[#DCE5F0] focus:border-[#0F2A4A]'
                        }`}
                      />
                      {nameTouched && !isNameValid && (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          Please enter your full name.
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cb-phone"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0F2A4A]"
                      >
                        10-Digit Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#4A607A]">
                          +91
                        </span>
                        <input
                          id="cb-phone"
                          type="tel"
                          inputMode="numeric"
                          required
                          maxLength={10}
                          value={phone}
                          onChange={handlePhoneChange}
                          onBlur={() => setPhoneTouched(true)}
                          placeholder="9952150505"
                          autoComplete="tel-national"
                          className={`w-full rounded-xl border bg-[#F4F7FB] py-3 pl-12 pr-10 text-sm font-medium text-[#0F2A4A] placeholder-[#7B8FA6] transition-colors focus:bg-white focus:outline-none ${
                            phoneTouched && phone.length > 0
                              ? phoneCheck.valid
                                ? 'border-emerald-500 focus:border-emerald-600'
                                : 'border-red-400 focus:border-red-500'
                              : phoneTouched && phone.length === 0
                                ? 'border-red-400 focus:border-red-500'
                                : 'border-[#DCE5F0] focus:border-[#0F2A4A]'
                          }`}
                        />
                        {phoneTouched && phone.length > 0 && (
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                            {phoneCheck.valid ? (
                              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600" />
                            ) : (
                              <AlertCircle className="h-4.5 w-4.5 text-red-500" />
                            )}
                          </span>
                        )}
                      </div>
                      {phoneTouched && !phoneCheck.valid ? (
                        <p className="mt-1.5 text-xs font-medium text-red-600">
                          {phoneCheck.error}
                        </p>
                      ) : phoneTouched && phoneCheck.valid ? (
                        <p className="mt-1.5 text-xs font-semibold text-emerald-700">
                          Valid 10-digit Indian mobile number.
                        </p>
                      ) : (
                        <p className="mt-1.5 text-xs text-[#5B7088]">
                          We&apos;ll call or WhatsApp you on this number.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Course Selection */}
                  <div>
                    <label
                      htmlFor="cb-course"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0F2A4A]"
                    >
                      Course <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="cb-course"
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      className="w-full cursor-pointer rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] px-4 py-3 text-sm font-semibold text-[#0F2A4A] transition-colors focus:border-[#0F2A4A] focus:bg-white focus:outline-none"
                    >
                      {COURSES.map((item) => (
                        <option key={item.id} value={item.value}>
                          {item.title} — {item.schedule}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Medium Selection */}
                  <div>
                    <span className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#0F2A4A]">
                      Preferred Medium
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {MEDIUM_OPTIONS.map((option) => {
                        const active = medium === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setMedium(option)}
                            aria-pressed={active}
                            className={`cursor-pointer rounded-xl border px-3 py-2.5 text-sm font-bold transition-all ${
                              active
                                ? 'border-[#0F2A4A] bg-[#0F2A4A] text-white shadow-sm'
                                : 'border-[#DCE5F0] bg-[#F4F7FB] text-[#0F2A4A] hover:border-[#0F2A4A]/40 hover:bg-white'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Preferred Callback Time */}
                  <div>
                    <span className="mb-2 block text-xs font-bold uppercase tracking-wide text-[#0F2A4A]">
                      Preferred Callback Time
                    </span>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {TIME_OPTIONS.map((option) => {
                        const active = preferredTime === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => setPreferredTime(option.value)}
                            aria-pressed={active}
                            className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-xs font-bold transition-all sm:text-sm ${
                              active
                                ? 'border-[#D4A017] bg-[#FDF6E2] text-[#0F2A4A] shadow-sm ring-1 ring-[#D4A017]'
                                : 'border-[#DCE5F0] bg-[#F4F7FB] text-[#0F2A4A] hover:border-[#0F2A4A]/40 hover:bg-white'
                            }`}
                          >
                            <div>{option.value}</div>
                            <div className="mt-0.5 text-[11px] font-medium text-[#5B7088]">
                              {option.label.match(/\(([^)]+)\)/)?.[1]}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
                    >
                      <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] px-6 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-[#173A63] hover:shadow-lg active:scale-[0.99] sm:text-base"
                  >
                    <PhoneCall className="h-5 w-5 text-[#D4A017]" />
                    <span>Submit Callback Request</span>
                  </button>

                  <p className="text-center text-xs text-[#5B7088]">
                    After submitting, you&apos;ll also get a one-click{' '}
                    <span className="font-semibold text-[#1DA851]">WhatsApp</span> button with your
                    details pre-filled.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
