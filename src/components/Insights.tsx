import { motion } from "framer-motion";
import { Newspaper, FileText, Briefcase, GraduationCap, Clock } from "lucide-react";
import { INSIGHTS, CATEGORIES } from "../data";
import { SectionHeading } from "./SectionHeading";
import { Reveal, StaggerGroup, itemVariants } from "./Reveal";
import { ArrowUpRight } from "./icons";
import type { LucideIcon } from "lucide-react";

const catIcon: Record<string, LucideIcon> = {
  newsletter: Newspaper,
  article: FileText,
  case: Briefcase,
  ca: GraduationCap,
};

const catStyle: Record<string, { dot: string; text: string; chip: string }> = {
  newsletter: {
    dot: "bg-gold",
    text: "text-gold-deep dark:text-gold-light",
    chip: "bg-gold/10",
  },
  article: {
    dot: "bg-emerald-deep dark:bg-emerald-bright",
    text: "text-emerald-deep dark:text-emerald-bright",
    chip: "bg-emerald-deep/[0.08] dark:bg-emerald-bright/10",
  },
  case: {
    dot: "bg-gold-deep",
    text: "text-gold-deep dark:text-gold-light",
    chip: "bg-gold/10",
  },
  ca: {
    dot: "bg-emerald-bright",
    text: "text-emerald-deep dark:text-emerald-bright",
    chip: "bg-emerald-deep/[0.08] dark:bg-emerald-bright/10",
  },
};

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function Insights() {
  return (
    <section id="insights" className="scroll-mt-24">
      <div className="mb-7 flex items-end justify-between gap-4">
        <SectionHeading eyebrow="Featured" title="Latest Insights" />
      </div>

      <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2" stagger={0.08}>
        {INSIGHTS.map((item) => {
          const cat = CATEGORIES[item.category];
          const style = catStyle[item.category];
          const Icon = catIcon[item.category];
          return (
            <motion.a
              key={item.title}
              href="https://www.linkedin.com/in/sreejiths"
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.35, ease }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface/70 p-5 backdrop-blur-md transition-colors duration-300 hover:border-gold/50"
            >
              {/* top accent on hover */}
              <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-emerald-deep via-gold to-transparent transition-transform duration-500 group-hover:scale-x-100" />

              <div className="flex items-start justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[0.66rem] font-bold uppercase tracking-[0.12em] ${style.chip} ${style.text}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                  {cat.label}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition-all duration-300 group-hover:bg-gold group-hover:text-emerald-deeper">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2.3}
                  />
                </span>
              </div>

              <h3 className="mt-4 font-sans text-[1.05rem] font-bold leading-snug tracking-tight text-[var(--text)]">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-[0.85rem] leading-relaxed text-muted">
                {item.excerpt}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[0.72rem] font-medium">
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <Icon className="h-3.5 w-3.5 text-gold" strokeWidth={2} />
                  {item.meta}
                </span>
                <span className="inline-flex items-center gap-1 text-muted">
                  <Clock className="h-3.5 w-3.5" strokeWidth={2} />
                  {item.read}
                </span>
              </div>
            </motion.a>
          );
        })}
      </StaggerGroup>

      <Reveal delay={0.1} className="mt-7">
        <a
          href="https://www.linkedin.com/in/sreejiths"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-emerald-deep transition-colors hover:text-gold dark:text-emerald-bright"
        >
          View all insights on LinkedIn
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2.3}
          />
        </a>
      </Reveal>
    </section>
  );
}
