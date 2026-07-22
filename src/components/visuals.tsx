export function AccessVisual() {
  const cities = ['Barcelona', 'Lisbon', 'Berlin', 'Austin']
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">Book a workspace</p>
      <div className="mt-4 space-y-2.5">
        {cities.map((c, i) => (
          <div
            key={c}
            className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold ${
              i === 0 ? 'border-caramel bg-caramel/10 text-ink' : 'border-line text-ink-soft'
            }`}
          >
            <span>{c}</span>
            {i === 0 ? (
              <span className="rounded-full bg-caramel px-2.5 py-1 text-xs font-bold text-ink">Booked</span>
            ) : (
              <span className="text-xs text-ink-soft/70">Available now</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function SpendVisual() {
  const teams = [
    { name: 'Engineering', used: 0, cap: 4200 },
    { name: 'Sales', used: 0, cap: 6100 },
    { name: 'Design', used: 0, cap: 2000 },
    { name: 'Operations', used: 0, cap: 1800 },
  ]
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">Team budgets</p>
      <div className="mt-4 space-y-4">
        {teams.map((t) => (
          <div key={t.name}>
            <div className="flex justify-between text-xs font-semibold text-ink-soft">
              <span>{t.name}</span>
              <span>${t.used} / ${t.cap.toLocaleString()}</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-cream-deep">
              <div className="h-full w-0 rounded-full bg-caramel" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-blush/15 px-4 py-3 text-xs font-semibold text-ink">
        Budget cap enforced &mdash; Operations booking blocked at limit. Finance notified automatically.
      </div>
    </div>
  )
}

export function PolicyVisual() {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">Compliance rate</p>
      <div className="mt-4 flex items-end gap-1 text-4xl font-extrabold text-ink">0%</div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-cream-deep">
        <div className="h-full w-[92%] rounded-full bg-sage" />
      </div>
      <p className="mt-1 text-xs text-ink-soft">Approved workspace types &middot; all regions &middot; all roles</p>

      <div className="mt-6 flex items-center justify-between rounded-xl border border-line px-4 py-3">
        <div>
          <p className="text-sm font-bold text-ink">Monthly spend caps</p>
          <p className="text-xs text-ink-soft">By team &middot; by region</p>
        </div>
        <span className="rounded-full bg-sage/20 px-2.5 py-1 text-xs font-bold text-ink">Active</span>
      </div>
    </div>
  )
}

export function VendorVisual() {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">The old way</p>
      <div className="mt-3 space-y-2">
        {['Contract &mdash; New York', 'Contract &mdash; London', 'Contract &mdash; Berlin', 'Contract &mdash; Amsterdam', '+ 9 more contracts'].map(
          (row) => (
            <div
              key={row}
              className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-ink-soft/70"
              dangerouslySetInnerHTML={{ __html: row }}
            />
          ),
        )}
      </div>
      <div className="my-4 text-center text-xs font-bold uppercase tracking-wide text-caramel-dark">vs.</div>
      <div className="rounded-2xl border border-caramel bg-caramel/10 px-4 py-4">
        <p className="text-sm font-bold text-ink">Souffl&eacute;: one contract, every workspace</p>
        <p className="mt-1 text-xs text-ink-soft">One invoice replaces every regional vendor relationship.</p>
        <span className="mt-3 inline-block rounded-full bg-caramel px-2.5 py-1 text-xs font-bold text-ink">Active</span>
      </div>
    </div>
  )
}

export function UsageVisual() {
  const spots = [
    { name: 'Gràcia', pct: 94 },
    { name: 'Eixample', pct: 61 },
  ]
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">Workspace utilization</p>
      <div className="mt-4 space-y-4">
        {spots.map((s) => (
          <div key={s.name}>
            <div className="flex justify-between text-xs font-semibold text-ink-soft">
              <span>{s.name}</span>
              <span>0%</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-cream-deep">
              <div className="h-full rounded-full bg-blush" style={{ width: `${s.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-sage/15 px-4 py-3 text-xs font-semibold text-ink">
        Consolidation opportunity: Gràcia (94%) and Eixample (61%) serve overlapping demand.
        One location could absorb both.
      </div>
    </div>
  )
}
