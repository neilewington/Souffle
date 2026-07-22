const columns = [
  {
    heading: 'Company',
    links: ['Our Story', 'Careers', 'Individual', 'Pricing', 'How Credits Work', 'For Workspaces', 'FAQ'],
  },
  {
    heading: 'Why Soufflé?',
    links: ['Soufflé vs. a traditional lease', 'Soufflé vs. day passes', 'Soufflé vs. juggling vendors'],
  },
  {
    heading: 'Cities',
    links: ['Barcelona', 'Lisbon', 'Berlin', 'Amsterdam', 'London', 'Austin', 'Chicago', 'See more →'],
  },
]

export default function Footer() {
  return (
    <footer id="locations" className="border-t border-line bg-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="flex items-center gap-2 text-lg font-extrabold text-ink">
              <svg width="22" height="22" viewBox="0 0 64 64" aria-hidden="true">
                <path d="M20 40c0-14 6-22 12-22s12 8 12 22c0 4-24 4-24 0z" fill="#E2A33D" />
                <path d="M20 40c0-2 24-2 24 0-1 4-6 6-12 6s-11-2-12-6z" fill="#C4831F" />
              </svg>
              souffl&eacute;
            </a>
            <p className="mt-4 max-w-xs text-sm text-ink-soft">
              Distributed workspace infrastructure for teams that work everywhere.
            </p>
            <div className="mt-6 flex flex-col gap-2 text-xs font-semibold text-ink-soft" id="individual">
              <span className="uppercase tracking-wide">Get the app</span>
              <span>App Store &middot; Google Play &middot; Slack</span>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">{col.heading}</p>
              <ul className="mt-4 space-y-2.5 text-sm text-ink">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-caramel-dark">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-ink-soft sm:flex-row" id="pricing">
          <p>&copy; 2026 Souffl&eacute;, Inc.</p>
          <div className="flex flex-wrap justify-center gap-5">
            <a href="#" className="hover:text-ink">Privacy</a>
            <a href="#" className="hover:text-ink">Terms</a>
            <a href="#" className="hover:text-ink">Resources</a>
            <a href="#" className="hover:text-ink">Contact</a>
            <a href="#" className="hover:text-ink">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
