import { motion } from "framer-motion";
import { BadgeCheck, MapPin } from "lucide-react";
import profile from "../assets/profile.jpg";
import { PROFILE, STATS } from "../data";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function Hero() {
  return (
    <header className="flex flex-col items-center pt-6 text-center">
      {/* Profile photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
        className="relative mb-7"
      >
        {/* outer glow */}
        <div className="absolute -inset-5 rounded-full bg-gradient-to-tr from-emerald-deep/30 via-transparent to-gold/30 blur-2xl" />

        {/* rotating gold accent ring */}
        <svg
          className="animate-spin-slow absolute -inset-[6px] h-[calc(100%+12px)] w-[calc(100%+12px)]"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="48"
            stroke="rgba(201,162,39,0.25)"
            strokeWidth="0.8"
          />
          <circle
            cx="50"
            cy="50"
            r="48"
            stroke="#C9A227"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="40 260"
          />
        </svg>

        {/* photo */}
        <div className="relative h-32 w-32 overflow-hidden rounded-full ring-1 ring-gold/50 ring-offset-2 ring-offset-[var(--bg)] sm:h-36 sm:w-36">
          <img
            src={profile}
            alt="Portrait of Sreejith S, Chartered Accountant and Finance Analyst"
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
            width={144}
            height={144}
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-emerald-deep/25 via-transparent to-transparent" />
        </div>

        {/* verified badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5, ease }}
          className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-deep text-gold shadow-lg ring-2 ring-[var(--bg)]"
        >
          <BadgeCheck className="h-5 w-5" strokeWidth={2.2} />
        </motion.div>
      </motion.div>

      {/* Status pill */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6, ease }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/70 px-3.5 py-1.5 backdrop-blur-md"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-bright opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-bright" />
        </span>
        <span className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-muted">
          {PROFILE.status}
        </span>
      </motion.div>

      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.7, ease }}
        className="font-sans text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl"
      >
        Sreejith{" "}
        <span className="gold-text">S</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.7, ease }}
        className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-emerald-deep dark:text-emerald-bright"
      >
        {PROFILE.subtitle.map((s, i) => (
          <span key={s} className="flex items-center gap-2">
            {i > 0 && <span className="text-gold">•</span>}
            {s}
          </span>
        ))}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.62, duration: 0.7, ease }}
        className="mt-2 text-[0.78rem] font-medium uppercase tracking-[0.22em] text-muted"
      >
        {PROFILE.tags.join("  ·  ")}
      </motion.p>

      {/* Intro */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.72, duration: 0.7, ease }}
        className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-muted sm:text-base"
      >
        {PROFILE.intro}
      </motion.p>

      {/* Location */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6, ease }}
        className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-muted"
      >
        <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={2} />
        {PROFILE.location}
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease }}
        className="mt-7 grid w-full max-w-md grid-cols-3 divide-x divide-[var(--border)] rounded-2xl border border-line bg-surface/60 py-4 backdrop-blur-md"
      >
        {STATS.map((s) => (
          <div key={s.label} className="px-2">
            <div className="font-sans text-xl font-extrabold tracking-tight text-emerald-deep dark:text-emerald-bright sm:text-2xl">
              {s.value}
            </div>
            <div className="mt-0.5 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-muted">
              {s.label}
            </div>
          </div>
        ))}
      </motion.div>
    </header>
  );
}
