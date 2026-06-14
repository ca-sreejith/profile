import {
  GraduationCap,
  LineChart,
  Briefcase,
  PenLine,
  type LucideIcon,
} from "lucide-react";
import { HIGHLIGHTS, EXPERTISE } from "../data";
import { SectionHeading } from "./SectionHeading";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";

const icons: LucideIcon[] = [GraduationCap, LineChart, Briefcase, PenLine];

export function About() {
  return (
    <section id="about" className="scroll-mt-24">
      <SectionHeading eyebrow="About" title="The Journey So Far" />

      <Reveal delay={0.05} direction="up">
        <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted sm:text-base">
          I'm a Chartered Accountancy finalist passionate about turning complex
          financial information into clear, actionable insight. My work sits at
          the intersection of numbers and narrative — exploring finance,
          taxation, valuations and corporate strategy through real-world case
          studies and thought leadership.
        </p>
      </Reveal>

      {/* Highlights */}
      <StaggerGroup className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2" stagger={0.08}>
        {HIGHLIGHTS.map((h, i) => {
          const Icon = icons[i] ?? GraduationCap;
          return (
            <StaggerItem key={h.title}>
              <div className="group h-full rounded-2xl border border-line-strong bg-surface/60 p-5 backdrop-blur-md transition-all duration-300 hover:border-gold/50 hover:shadow-lg">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-deep/[0.08] text-emerald-deep ring-1 ring-line transition-all duration-300 group-hover:bg-emerald-deep group-hover:text-gold dark:bg-ivory/5 dark:text-emerald-bright">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-sans text-[1.02rem] font-bold tracking-tight text-[var(--text)]">
                  {h.title}
                </h3>
                <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
                  {h.body}
                </p>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerGroup>

      {/* Expertise tags */}
      <Reveal delay={0.1} className="mt-8">
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.24em] text-muted">
          Areas of Expertise
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {EXPERTISE.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-line-strong bg-surface/60 px-3.5 py-1.5 text-[0.78rem] font-medium text-[var(--text)] backdrop-blur-sm transition-all duration-300 hover:border-gold/60 hover:text-gold-deep hover:shadow-sm dark:hover:text-gold-light"
            >
              {skill}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
