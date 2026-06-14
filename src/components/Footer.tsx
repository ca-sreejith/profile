import { ArrowUp } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-line pt-8 pb-2">
      <div className="flex flex-col items-center gap-4 text-center">
        {/* Monogram */}
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-deep ring-1 ring-gold/30">
          <span className="font-sans text-lg font-extrabold tracking-tight gold-text">
            SS
          </span>
        </div>

        <p className="font-sans text-sm font-bold tracking-tight text-[var(--text)]">
          Built by{" "}
          <span className="text-emerald-deep dark:text-emerald-bright">
            Sreejith S
          </span>
        </p>
        <p className="text-[0.78rem] font-medium text-muted">
          Chartered Accountant · Finance &amp; Business Analyst
        </p>

        <div className="mt-1 flex items-center gap-4">
          <a
            href="#top"
            className="group inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-gold"
          >
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={2.3}
            />
            Back to top
          </a>
        </div>

        <p className="mt-2 text-[0.7rem] tracking-wide text-muted/80">
          © {year} Sreejith S · All rights reserved
        </p>
      </div>
    </footer>
  );
}
