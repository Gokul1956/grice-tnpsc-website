import { Award, Wallet, CalendarDays, Target, Sparkles } from 'lucide-react';
import { WHY_GRICE } from '../data/institute';

const ICON_MAP = {
  award: Award,
  wallet: Wallet,
  calendar: CalendarDays,
  target: Target,
};

export default function WhyGriceSection() {
  return (
    <section id="why-grice" className="scroll-mt-20 bg-[#F4F7FB] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF6E2] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#9A6F05]">
            <Sparkles className="h-3.5 w-3.5" />
            Why Choose GRICE
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl">
            Built for Serious TNPSC Aspirants
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4A607A]">
            Four pillars that make GRICE the preferred weekend TNPSC coaching institute in Melur,
            Madurai.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_GRICE.map((item) => {
            const Icon = ICON_MAP[item.icon] || Award;
            return (
              <div
                key={item.id}
                className="group flex flex-col rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4A017]/60 hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F2A4A] text-[#D4A017] shadow-sm transition-colors group-hover:bg-[#173A63]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#F4F7FB] px-2.5 py-1 text-[11px] font-bold text-[#4A607A]">
                    {item.accent}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold leading-snug text-[#0F2A4A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A607A]">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
