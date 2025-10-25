import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="mt-24 bg-slate-950 text-slate-100"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-lg font-semibold text-white shadow-lg shadow-emerald-500/40">
                GE
              </span>
              <div>
                <p className="text-lg font-semibold">Green Energy</p>
                <p className="text-sm text-slate-300">
                  Optimisez vos projets solaires facilement.
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-lg text-sm leading-6 text-slate-400">
              Nous accompagnons les ingénieurs et bureaux d&apos;études pour
              dimensionner rapidement des installations solaires on-grid, off-grid
              et des systèmes de pompage performants.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Contact
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <Link href="mailto:contact@greenenergy.com" className="hover:text-emerald-300">
                  contact@greenenergy.com
                </Link>
              </li>
              <li>
                <Link href="tel:+33123456789" className="hover:text-emerald-300">
                  +33 1 23 45 67 89
                </Link>
              </li>
              <li>9 rue de la Transition, Paris</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
              Ressources
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/mentions-legales" className="hover:text-emerald-300">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="https://www.linkedin.com" className="hover:text-emerald-300">
                  LinkedIn
                </Link>
              </li>
              <li>
                <Link href="https://twitter.com" className="hover:text-emerald-300">
                  X (Twitter)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} Green Energy. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
