export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Light mode glows */}
      <div className="absolute inset-0 dark:hidden">
        <div className="animate-float-slow absolute -left-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-emerald-deep/[0.10] blur-[90px]" />
        <div className="animate-float-slow-2 absolute -right-24 top-1/3 h-[24rem] w-[24rem] rounded-full bg-gold/[0.12] blur-[90px]" />
        <div className="absolute bottom-0 left-1/4 h-[20rem] w-[20rem] rounded-full bg-emerald-bright/[0.07] blur-[80px]" />
      </div>

      {/* Dark mode glows */}
      <div className="absolute inset-0 hidden dark:block">
        <div className="animate-float-slow absolute -left-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-emerald-deep/40 blur-[100px]" />
        <div className="animate-float-slow-2 absolute -right-28 top-1/4 h-[26rem] w-[26rem] rounded-full bg-gold/[0.10] blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-[24rem] w-[24rem] rounded-full bg-emerald-bright/10 blur-[90px]" />
      </div>

      {/* Grain */}
      <div className="noise absolute inset-0 opacity-[0.035] dark:opacity-[0.05]" />

      {/* Top + bottom vignette for depth */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/[0.03] to-transparent dark:from-black/40" />
    </div>
  );
}
