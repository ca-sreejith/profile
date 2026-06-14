import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={align === "center" ? "text-center" : "text-left"}
      direction="up"
    >
      <div
        className={
          align === "center"
            ? "flex flex-col items-center"
            : "flex flex-col items-start"
        }
      >
        <div className="flex items-center gap-3">
          <span className="h-px w-7 bg-gold" />
          <span className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.28em] text-gold">
            {eyebrow}
          </span>
        </div>
        <h2 className="mt-3 font-sans text-2xl font-extrabold tracking-tight text-[var(--text)] sm:text-3xl">
          {title}
        </h2>
      </div>
    </Reveal>
  );
}
