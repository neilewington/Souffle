import type { ReactNode } from 'react'

type Stat = { label: string; value: string }

export default function FeatureSection({
  index,
  eyebrow,
  title,
  bullets,
  stats,
  cta,
  visual,
  reversed = false,
}: {
  index: string
  eyebrow: string
  title: string
  bullets: string[]
  stats: Stat[]
  cta: string
  visual: ReactNode
  reversed?: boolean
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
      <div
        className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${
          reversed ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-caramel-dark">
            {index} {eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          <ul className="mt-6 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-ink-soft">
                <span className="mt-1 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-caramel/20 text-caramel-dark">
                  ✓
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <a
            href="#solutions"
            className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-ink underline decoration-caramel decoration-2 underline-offset-4"
          >
            {cta} <span aria-hidden="true">&rarr;</span>
          </a>

          <div className="mt-9 flex gap-10">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-extrabold text-ink">{s.value}</p>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_20px_60px_-30px_rgba(33,28,43,0.35)] sm:p-8">
          {visual}
        </div>
      </div>
    </section>
  )
}
