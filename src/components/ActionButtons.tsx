import { motion } from "framer-motion";
import { LINKS } from "../data";
import { LinkGlyph, ArrowUpRight } from "./icons";
import { itemVariants } from "./Reveal";
import { cn } from "../utils/cn";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function ActionButtons() {
  return (
    <motion.nav
      aria-label="Primary links"
      className="flex w-full flex-col gap-3"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.7 } } }}
    >
      {LINKS.map((link) => {
        const isPrimary = link.primary;
        const external = link.external;
        return (
          <motion.a
            key={link.label}
            href={link.href}
            {...(external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            variants={itemVariants}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.4, ease }}
            className={cn(
              "group relative flex items-center gap-4 overflow-hidden rounded-2xl px-4 py-3.5 sm:px-5",
              "border shadow-sm transition-colors duration-300",
              isPrimary
                ? "border-transparent bg-emerald-deep text-ivory shadow-[0_18px_40px_-18px_rgba(11,79,58,0.7)]"
                : "border-line-strong bg-surface/70 text-[var(--text)] backdrop-blur-md hover:border-gold/60"
            )}
          >
            {/* shimmer sweep on hover */}
            <span
              className={cn(
                "pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full",
                isPrimary ? "via-ivory/20" : "via-gold/10"
              )}
            />

            {/* icon badge */}
            <span
              className={cn(
                "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105",
                isPrimary
                  ? "bg-ivory/12 text-gold ring-1 ring-ivory/15"
                  : "bg-emerald-deep/[0.07] text-emerald-deep ring-1 ring-line group-hover:bg-emerald-deep group-hover:text-gold dark:bg-ivory/5"
              )}
            >
              <LinkGlyph name={link.icon} className="h-5 w-5" />
            </span>

            {/* label */}
            <span className="relative flex min-w-0 flex-1 flex-col">
              <span
                className={cn(
                  "font-sans text-[0.98rem] font-bold leading-tight tracking-tight",
                  isPrimary ? "text-ivory" : "text-[var(--text)]"
                )}
              >
                {link.label}
              </span>
              <span
                className={cn(
                  "truncate text-[0.78rem] font-medium",
                  isPrimary ? "text-ivory/70" : "text-muted"
                )}
              >
                {link.description}
              </span>
            </span>

            {/* arrow */}
            <span
              className={cn(
                "relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                isPrimary
                  ? "text-gold"
                  : "text-muted group-hover:bg-gold group-hover:text-emerald-deeper"
              )}
            >
              <ArrowUpRight
                className="h-[1.05rem] w-[1.05rem] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.3}
              />
            </span>
          </motion.a>
        );
      })}
    </motion.nav>
  );
}
