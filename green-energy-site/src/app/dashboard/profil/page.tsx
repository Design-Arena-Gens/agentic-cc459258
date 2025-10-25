const team = [
  { name: "Jade", role: "Responsable études", status: "Actif" },
  { name: "Malick", role: "Ingénieur stockage", status: "Actif" },
  { name: "Nina", role: "Chef de projet", status: "Invité" },
];

export default function DashboardProfilPage() {
  return (
    <div className="space-y-10">
      <header className="border-b border-slate-100 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Profil & équipe
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">
          Gérez votre compte et vos collaborateurs
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Mettez à jour vos informations, ajustez les notifications et invitez des membres
          à collaborer sur vos projets.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <form className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/60">
          <h2 className="text-lg font-semibold text-slate-900">Informations personnelles</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 text-sm">
            <div className="space-y-2">
              <label htmlFor="firstName" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Prénom
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                defaultValue="Jade"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="lastName" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Nom
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                defaultValue="Diallo"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                defaultValue="jade@greenenergy.com"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="role" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Rôle
              </label>
              <input
                id="role"
                name="role"
                type="text"
                defaultValue="Responsable études"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Téléphone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                defaultValue="+33 1 23 45 67 89"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 font-semibold text-white shadow shadow-emerald-200 transition hover:bg-emerald-600"
            >
              Enregistrer
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-emerald-200 px-6 py-3 font-semibold text-emerald-600 transition hover:border-emerald-400 hover:text-emerald-700"
            >
              Modifier le mot de passe
            </button>
          </div>
        </form>

        <div className="space-y-6">
          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/60">
            <h2 className="text-lg font-semibold text-slate-900">Équipe</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {team.map((member) => (
                <li
                  key={member.name}
                  className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{member.name}</p>
                    <p className="text-xs text-slate-500">{member.role}</p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600">
                    {member.status}
                  </span>
                </li>
              ))}
            </ul>
            <button className="mt-4 w-full rounded-full border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-600 transition hover:border-emerald-400 hover:text-emerald-700">
              Inviter un membre
            </button>
          </section>

          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/60">
            <h2 className="text-lg font-semibold text-slate-900">Notifications</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span>Alertes de recalcul automatique</span>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                  Activé
                </span>
              </li>
              <li className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span>Rapports hebdomadaires</span>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                  Activé
                </span>
              </li>
              <li className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
                <span>Alertes budgets dépassés</span>
                <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-600">
                  À configurer
                </span>
              </li>
            </ul>
          </section>
        </div>
      </section>
    </div>
  );
}
