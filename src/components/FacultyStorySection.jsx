import { ShieldCheck, Award, HeartHandshake, MapPin, Quote } from 'lucide-react';
import { INSTITUTE } from '../data/institute';

export default function FacultyStorySection() {
  return (
    <section id="faculty" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF6E2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#9A6F05]">
            <Award className="h-3.5 w-3.5" />
            Faculty &amp; Institute Story
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl">
            Guided by Proven Experience &amp; Purpose
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A607A]">
            Strong mentorship turns sincere preparation into government-service success.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Spotlight Card: Mr. A. Selvakumar */}
          <div className="lg:col-span-7">
            <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE5F0] bg-[#0F2A4A] p-6 text-white shadow-xl sm:p-8 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4A017] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#0F2A4A]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Lead Faculty Spotlight
                  </span>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">
                    {INSTITUTE.leadFaculty.experience} Mentoring
                  </span>
                </div>

                <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
                  {/* Authentic Monogram Crest */}
                  <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border-2 border-[#D4A017]/80 bg-gradient-to-br from-[#1B4270] to-[#0B1E36] shadow-lg">
                    <span className="text-3xl font-extrabold tracking-tight text-white">
                      {INSTITUTE.leadFaculty.initials}
                    </span>
                    <span
                      className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#D4A017] text-[#0F2A4A] shadow-md"
                      aria-hidden="true"
                    >
                      <Award className="h-4 w-4" />
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {INSTITUTE.leadFaculty.name}
                    </h3>
                    <p className="mt-1 text-base font-bold text-[#F6D678]">
                      {INSTITUTE.leadFaculty.role}
                    </p>
                    <p className="mt-1 text-xs font-medium text-slate-300">
                      Senior TNPSC Mentor · 20+ Years of Coaching Experience
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-slate-200/95 sm:text-base">
                  With over <strong className="font-semibold text-white">20+ years of experience</strong>{' '}
                  coaching TNPSC candidates, <strong className="font-semibold text-white">{INSTITUTE.leadFaculty.name}</strong>{' '}
                  brings both deep subject mastery and firsthand perspective as a serving{' '}
                  <strong className="font-semibold text-[#F6D678]">{INSTITUTE.leadFaculty.role}</strong>.
                  His clear explanations, disciplined test-oriented approach, and practical exam
                  strategies help aspirants tackle Group 2, 2A, Group 4, and VAO with confidence.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 text-center sm:text-left">
                <div>
                  <div className="text-lg font-extrabold text-[#D4A017] sm:text-xl">20+</div>
                  <div className="text-xs text-slate-300">Years Teaching</div>
                </div>
                <div>
                  <div className="text-lg font-extrabold text-[#D4A017] sm:text-xl">2 &amp; 4</div>
                  <div className="text-xs text-slate-300">Group Focus</div>
                </div>
                <div>
                  <div className="text-lg font-extrabold text-[#D4A017] sm:text-xl">1-on-1</div>
                  <div className="text-xs text-slate-300">Exam Guidance</div>
                </div>
              </div>
            </article>
          </div>

          {/* Institute Story: Gokul & Rahul */}
          <div className="lg:col-span-5">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE5F0] bg-[#F4F7FB] p-6 sm:p-8">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0F2A4A] shadow-sm ring-1 ring-[#DCE5F0]">
                  <HeartHandshake className="h-5 w-5 text-[#D4A017]" />
                </div>

                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0F2A4A]">
                  The GRICE Mission
                </h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#9A6F05]">
                  Founded by {INSTITUTE.founders}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#4A607A] sm:text-base">
                  <strong className="font-semibold text-[#0F2A4A]">
                    Gokul and Rahul Institute for Competitive Exam (GRICE)
                  </strong>{' '}
                  was established in Melur with one clear conviction: deserving students from local
                  towns and rural communities shouldn&apos;t have to travel far or pay steep fees to
                  receive disciplined, top-quality TNPSC coaching.
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#4A607A] sm:text-base">
                  Through affordable weekend offline classes, bilingual support, structured revision,
                  and personal mentoring, founders <strong className="font-semibold text-[#0F2A4A]">Gokul &amp; Rahul</strong>{' '}
                  are committed to turning every hardworking aspirant&apos;s government-job dream
                  into reality.
                </p>

                <div className="mt-6 rounded-xl border border-[#D4A017]/30 bg-[#FDF6E2] p-4">
                  <Quote className="h-4 w-4 text-[#BA8B10]" />
                  <p className="font-tamil mt-1 text-sm font-bold text-[#0F2A4A]">
                    {INSTITUTE.tamilTagline}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#6B571A]">
                    Quality TNPSC preparation, accessible fees, right here in Melur.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-[#DCE5F0] pt-4 text-xs font-semibold text-[#4A607A]">
                <MapPin className="h-4 w-4 shrink-0 text-[#D4A017]" />
                <span>Serving aspirants across {INSTITUTE.location}</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
