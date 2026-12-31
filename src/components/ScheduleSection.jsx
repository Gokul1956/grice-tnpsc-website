import { CalendarDays, Clock, MapPin, PhoneCall } from 'lucide-react';
import { INSTITUTE, SCHEDULE_FLOW } from '../data/institute';

export default function ScheduleSection({ onRequestCallback }) {
  return (
    <section id="schedule" className="scroll-mt-20 bg-[#0F2A4A] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Summary */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A017]/40 bg-[#D4A017]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F6D678]">
              <CalendarDays className="h-3.5 w-3.5" />
              Batch Schedule
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Offline Weekend Classes Built Around Your Week
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-200/90 sm:text-base">
              Balance your college lectures, job, or self-study smoothly during weekdays — and get
              focused, distraction-free classroom coaching every weekend in Melur.
            </p>

            <div className="mt-6 space-y-3 rounded-2xl border border-white/15 bg-white/[0.06] p-5">
              <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 shrink-0 text-[#D4A017]" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Class Days
                  </div>
                  <div className="text-sm font-bold text-white">{INSTITUTE.scheduleDays}</div>
                </div>
              </div>
              <div className="h-px bg-white/10" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#D4A017]" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Timing
                  </div>
                  <div className="text-sm font-bold text-white">{INSTITUTE.scheduleTime}</div>
                </div>
              </div>
              <div className="h-px bg-white/10" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#D4A017]" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                    Mode &amp; Location
                  </div>
                  <div className="text-sm font-bold text-white">
                    Offline Classroom · {INSTITUTE.location}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRequestCallback()}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#D4A017] px-5 py-3 text-sm font-bold text-[#0F2A4A] transition-all hover:bg-[#E2B029] active:scale-[0.98]"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Reserve a Callback for Next Batch</span>
            </button>
          </div>

          {/* Right Typical Weekend Flow */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-5 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold text-white">Typical Weekend Session Format</h3>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#F6D678]">
                  6 Hours / Day (incl. Break)
                </span>
              </div>

              <div className="space-y-4">
                {SCHEDULE_FLOW.map((block, index) => (
                  <div
                    key={block.time}
                    className="relative flex gap-4 rounded-xl border border-white/10 bg-[#0B2038]/70 p-4 sm:p-5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D4A017] text-sm font-extrabold text-[#0F2A4A]">
                      {index + 1}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#F6D678]">
                        {block.time}
                      </div>
                      <h4 className="mt-1 text-base font-bold text-white">{block.title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">{block.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-300/80">
                *Exact weekly lecture &amp; test schedule is shared with enrolled students inside
                the classroom batch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
