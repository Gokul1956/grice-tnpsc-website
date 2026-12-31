import { BookOpen, CheckCircle2, CalendarDays, Clock, Users, ArrowRight } from 'lucide-react';
import { COURSES } from '../data/institute';

export default function CoursesSection({ onSelectCourse }) {
  return (
    <section id="courses" className="scroll-mt-20 bg-[#F4F7FB] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF6E2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#9A6F05]">
            <BookOpen className="h-3.5 w-3.5" />
            Courses Offered
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl">
            Targeted TNPSC Weekend Programs
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A607A]">
            Comprehensive offline classroom coaching structured for clarity, steady revision, and
            real exam confidence — held every Saturday &amp; Sunday in Melur.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {COURSES.map((course, idx) => (
            <article
              key={course.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F2A4A]/25 hover:shadow-xl"
            >
              {/* Accent Top Bar */}
              <div
                className={`h-1.5 w-full ${idx === 0 ? 'bg-[#0F2A4A]' : 'bg-[#D4A017]'}`}
                aria-hidden="true"
              />

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                      idx === 0
                        ? 'bg-[#0F2A4A]/8 text-[#0F2A4A]'
                        : 'bg-[#FDF6E2] text-[#9A6F05]'
                    }`}
                  >
                    {course.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A607A]">
                    <CalendarDays className="h-3.5 w-3.5 text-[#D4A017]" />
                    {course.mode}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0F2A4A]">
                  {course.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#BA8B10]">{course.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A607A]">{course.description}</p>

                {/* Timing Chip */}
                <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#DCE5F0] bg-[#F4F7FB] px-4 py-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F2A4A] text-[#D4A017]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wide text-[#5B7088]">
                      Offline Weekend Timings
                    </div>
                    <div className="text-sm font-bold text-[#0F2A4A]">{course.schedule}</div>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-6 space-y-3">
                  {course.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F2A4A]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A017]" />
                      <span className="font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#5B7088]">
                  <Users className="h-4 w-4 shrink-0 text-[#0F2A4A]/60" />
                  <span>Ideal for: {course.idealFor}</span>
                </div>

                <div className="mt-auto pt-7">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.value)}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#173A63] hover:shadow-md active:scale-[0.98]"
                  >
                    <span>Join / Apply for Callback</span>
                    <ArrowRight className="h-4 w-4 text-[#D4A017] transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
