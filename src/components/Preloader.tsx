import { motion } from "framer-motion";

export function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-emerald-deep"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-28 w-28 items-center justify-center"
      >
        {/* rotating ring */}
        <svg
          className="absolute inset-0 h-full w-full animate-spin-slow"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="rgba(248,246,242,0.12)"
            strokeWidth="2"
          />
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#C9A227"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="80 210"
          />
        </svg>
        {/* monogram */}
        <div className="font-sans text-4xl font-extrabold tracking-tight gold-text">
          SS
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6 }}
        className="mt-7 flex flex-col items-center gap-3"
      >
        <p className="font-sans text-[0.7rem] font-semibold uppercase tracking-[0.45em] text-ivory/80">
          Sreejith&nbsp;S
        </p>
        <div className="relative h-px w-36 overflow-hidden bg-ivory/15">
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-gold"
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{
              duration: 1.1,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
