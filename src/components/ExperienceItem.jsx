import { CalendarDays, CheckCircle2 } from "lucide-react";
import SectionReveal from "./SectionReveal.jsx";

export default function ExperienceItem({ item, index }) {
  return (
    <SectionReveal className="relative grid gap-5 md:grid-cols-[180px_1fr]" delay={index * 0.08}>
      <div className="hidden md:block" aria-hidden="true" />
      <article className="relative rounded-2xl border border-panel-border bg-panel p-6 text-slate-200 shadow-glow">
        <div className="absolute -left-[2.04rem] top-7 hidden h-4 w-4 rounded-full border-4 border-cyan bg-ink md:block" />
        <span className="mb-4 inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-black text-cyan">
          Experience {item.number}
        </span>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="text-2xl font-bold text-white">{item.role}</h3>
          <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-cyan/20 px-4 py-2 text-sm font-bold text-cyan">
            <CalendarDays aria-hidden="true" size={16} />
            {item.dates}
          </div>
        </div>
        <p className="mt-2 text-sm font-semibold text-gray-400">{item.company}</p>
        {item.summary ? <p className="mt-4 leading-8 text-gray-300">{item.summary}</p> : null}
        {item.bullets ? (
          <ul className="mt-5 space-y-3">
            {item.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-sm leading-7 text-gray-300">
                <CheckCircle2 aria-hidden="true" className="mt-1 shrink-0 text-cyan" size={18} />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </article>
    </SectionReveal>
  );
}
