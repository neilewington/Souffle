export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-ink">
          <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M20 40c0-14 6-22 12-22s12 8 12 22c0 4-24 4-24 0z" fill="#E2A33D" />
            <path d="M20 40c0-2 24-2 24 0-1 4-6 6-12 6s-11-2-12-6z" fill="#C4831F" />
          </svg>
          souffl&eacute;
        </a>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-ink-soft md:flex">
          <a href="#locations" className="hover:text-ink">Locations</a>
          <a href="#individual" className="hover:text-ink">Individual</a>
          <a href="#solutions" className="hover:text-ink">Solutions</a>
          <a href="#pricing" className="hover:text-ink">Pricing</a>
        </nav>

        <div className="flex items-center gap-5">
          <a href="#signin" className="hidden text-sm font-semibold text-ink underline decoration-2 underline-offset-8 sm:inline">
            Sign in
          </a>
          <a
            href="#signup"
            className="rounded-full bg-caramel px-5 py-2.5 text-sm font-bold text-ink shadow-sm transition hover:bg-caramel-dark hover:text-cream"
          >
            Sign up
          </a>
        </div>
      </div>
    </header>
  )
}
