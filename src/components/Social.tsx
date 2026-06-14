import { motion } from "framer-motion";
import { LinkedInIcon, XIcon, Mail } from "./icons";
import { SectionHeading } from "./SectionHeading";
import { StaggerGroup, StaggerItem } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const socials = [
  {
    label: "LinkedIn",
    handle: "in/sreejiths",
    href: "https://www.linkedin.com/in/sreejiths",
    Icon: LinkedInIcon,
    external: true,
  },
  {
    label: "X (Twitter)",
    handle: "@sreejiths",
    href: "https://x.com/sreejiths",
    Icon: XIcon,
    external: true,
  },
  {
    label: "Email",
    handle: "hello@sreejiths.com",
    href: "mailto:hello@sreejiths.com",
    Icon: Mail,
    external: false,
  },
];

export function Social() {
  return (
    <section id="connect" className="scroll-mt-24 text-center">
      <div className="flex justify-center">
        <SectionHeading eyebrow="Connect" title="Let's Stay in Touch" align="center" />
      </div>

      <StaggerGroup className="mt-9 flex items-start justify-center gap-6 sm:gap-10" stagger={0.1}>
        {socials.map(({ label, handle, href, Icon, external }) => (
          <StaggerItem key={label}>
            <motion.a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={label}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.35, ease }}
              className="group flex flex-col items-center gap-3"
            >
              <span className="relative flex h-[4.75rem] w-[4.75rem] items-center justify-center rounded-full border-2 border-line-strong bg-surface/70 backdrop-blur-md transition-all duration-300 group-hover:border-gold group-hover:bg-emerald-deep sm:h-20 sm:w-20">
                <span className="pointer-events-none absolute inset-0 rounded-full bg-gold/0 blur-lg transition-all duration-300 group-hover:bg-gold/30" />
                <Icon className="relative h-7 w-7 text-emerald-deep transition-colors duration-300 group-hover:text-gold dark:text-emerald-bright sm:h-8 sm:w-8" />
              </span>
              <span className="flex flex-col items-center gap-0.5">
                <span className="font-sans text-sm font-bold tracking-tight text-[var(--text)] transition-colors duration-300 group-hover:text-gold-deep dark:group-hover:text-gold-light">
                  {label}
                </span>
                <span className="max-w-[7.5rem] truncate text-[0.72rem] font-medium text-muted">
                  {handle}
                </span>
              </span>
            </motion.a>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
