import { useState } from 'react'

const stages = [
  {
    key: 'early',
    label: 'Early stage',
    range: '10 – 100 employees',
    title: 'Workspace infrastructure without the overhead of a real-estate team.',
    bullets: [
      'One platform replaces scattered day-pass memberships',
      'Employees get workspace anywhere, instantly',
      'Budget visibility from day one',
    ],
    statValue: '55%',
    statLabel: 'typically saved vs. a traditional office lease',
    quote:
      '“We stopped thinking about workspace entirely — book a city, and it just works, wherever the team is.”',
    person: 'Priya Ochoa',
    role: 'Co-founder, Fernweh Labs',
  },
  {
    key: 'scaling',
    label: 'Scaling',
    range: '100 – 500 employees',
    title: 'The governance layer growing teams can’t afford to skip.',
    bullets: [
      'Spend governed automatically across teams and cities',
      'Finance gets live reporting without asking',
      'Ops gains control without adding headcount',
    ],
    statValue: '68%',
    statLabel: 'higher satisfaction with flexible workspace access',
    quote:
      '“Every city runs on the same policy now. Growth stopped meaning more overhead for us.”',
    person: 'Marcus Webb',
    role: 'Head of Workplace, Northline Studio',
  },
  {
    key: 'enterprise',
    label: 'Enterprise',
    range: '500 – 1,000+ employees',
    title: 'Global policy, real-estate intelligence, and total spend visibility at scale.',
    bullets: [
      'Workspace managed as a governed, reportable asset',
      'Multi-region policy frameworks enforced automatically',
      'Usage intelligence informs real-estate strategy',
    ],
    statValue: '3–4%',
    statLabel: 'opex improvement within two quarters',
    quote:
      '“We’re distributed by design. Soufflé is the one system that makes that actually manageable.”',
    person: 'Elena Choi',
    role: 'People Operations, Halcyon Robotics',
  },
]

export default function Stages() {
  const [active, setActive] = useState(0)
  const s = stages[active]

  return (
    <section id="solutions" className="bg-cream-deep py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-caramel-dark">
          Built for every stage
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-center text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Workspace that scales with your company, without waste.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-ink-soft">
          Souffl&eacute; isn&rsquo;t a point solution you outgrow at 200 employees. The same platform
          that governs 10 people governs 1,000&mdash;and every stakeholder sees the value at every stage.
        </p>

        <div className="mx-auto mt-10 flex max-w-md justify-center gap-2 rounded-full border border-line bg-white p-1.5">
          {stages.map((st, i) => (
            <button
              key={st.key}
              onClick={() => setActive(i)}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-bold transition ${
                active === i ? 'bg-ink text-cream' : 'text-ink-soft hover:text-ink'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-10 rounded-3xl border border-line bg-white p-8 lg:grid-cols-2 lg:p-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-caramel-dark">{s.range}</p>
            <h3 className="mt-3 text-2xl font-extrabold leading-tight text-ink">{s.title}</h3>
            <ul className="mt-6 space-y-3">
              {s.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-ink-soft">
                  <span className="mt-1 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full bg-caramel/20 text-caramel-dark">
                    ✓
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <p className="text-4xl font-extrabold text-ink">{s.statValue}</p>
              <p className="text-sm text-ink-soft">{s.statLabel}</p>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl bg-cream p-7">
            <p className="text-lg leading-relaxed text-ink">{s.quote}</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-caramel/25 text-sm font-bold text-caramel-dark">
                {s.person.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <p className="text-sm font-bold text-ink">{s.person}</p>
                <p className="text-xs text-ink-soft">{s.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
