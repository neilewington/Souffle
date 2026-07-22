export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-sage/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-56 h-80 w-80 rounded-full bg-caramel/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-16 text-center lg:px-10">
        <a
          href="#guide"
          className="inline-flex items-center gap-3 rounded-full border border-line bg-white/70 px-4 py-2 text-xs font-semibold text-ink-soft shadow-sm transition hover:border-caramel/60"
        >
          <span className="rounded-full bg-caramel/20 px-2 py-0.5 font-bold text-caramel-dark">GUIDE</span>
          A practical guide to workspace budgets that scale on their own
          <span aria-hidden="true">&rarr;</span>
        </a>

        <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
          Trusted by teams at 3,000+ companies
        </p>

        <h1 className="mx-auto mt-6 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          Every workspace.
          <br />
          One system, fully governed.
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
          Souffl&eacute; gives distributed teams instant access to workspace worldwide, with spend,
          policy, and reporting that run themselves.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#demo"
            className="w-full rounded-full bg-ink px-7 py-3.5 text-sm font-bold text-cream transition hover:bg-ink/85 sm:w-auto"
          >
            Get a demo
          </a>
          <a
            href="#solutions"
            className="w-full rounded-full border border-line bg-white px-7 py-3.5 text-sm font-bold text-ink transition hover:border-ink sm:w-auto"
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  )
}
