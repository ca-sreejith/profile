import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({
  theme,
  toggle,
}: {
  theme: "light" | "dark";
  toggle: () => void;
}) {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-line-strong bg-surface/70 shadow-sm backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-gold/60 active:scale-95"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.4 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.3 }}
            className="text-gold"
          >
            <Sun className="h-[1.15rem] w-[1.15rem]" strokeWidth={2} />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.4 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.3 }}
            className="text-emerald-deep"
          >
            <Moon className="h-[1.15rem] w-[1.15rem]" strokeWidth={2} />
          </motion.span>
        )}
      </AnimatePresence>
      <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-transparent transition group-hover:ring-gold/30" />
    </button>
  );
}
