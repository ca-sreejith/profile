import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "./hooks/useTheme";
import { cn } from "./utils/cn";
import { Background } from "./components/Background";
import { Preloader } from "./components/Preloader";
import { ThemeToggle } from "./components/ThemeToggle";
import { Hero } from "./components/Hero";
import { ActionButtons } from "./components/ActionButtons";
import { Insights } from "./components/Insights";
import { About } from "./components/About";
import { Social } from "./components/Social";
import { Footer } from "./components/Footer";

export default function App() {
  const { theme, toggle } = useTheme();
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>

      <Background />

      {/* Floating top bar */}
      <div
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-line bg-ivory/75 backdrop-blur-xl dark:bg-charcoal/75"
            : "border-b border-transparent"
        )}
      >
        <div className="mx-auto flex max-w-xl items-center justify-between px-5 py-3 sm:px-6">
          <a href="#top" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-deep ring-1 ring-gold/25 transition-transform duration-300 group-hover:scale-105">
              <span className="font-sans text-[0.78rem] font-extrabold tracking-tight gold-text">
                SS
              </span>
            </span>
            <span className="font-sans text-sm font-bold tracking-tight text-[var(--text)]">
              Sreejith S
            </span>
          </a>
          <ThemeToggle theme={theme} toggle={toggle} />
        </div>
      </div>

      {/* Main content */}
      <AnimatePresence>
        {!loading && (
          <motion.main
            id="top"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-xl px-5 pb-10 pt-20 sm:px-6 sm:pt-24"
          >
            <Hero />
            <div className="mt-8">
              <ActionButtons />
            </div>
            <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-20">
              <Insights />
              <About />
              <Social />
            </div>
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
