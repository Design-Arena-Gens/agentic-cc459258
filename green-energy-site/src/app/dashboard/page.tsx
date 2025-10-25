const stats = [
  {
    label: "Production annuelle cumulée",
    value: "845 MWh",
    trend: "+12%",
    helper: "vs N-1",
  },
  {
    label: "Taux moyen d'autoconsommation",
    value: "68 %",
    trend: "+4 pts",
    helper: "Objectif 2024 : 70 %",
  },
  {
    label: "Temps moyen de calcul",
    value: "14 min",
    trend: "-6 min",
    helper: "Automatisation active",
  },
];

const pipelines = [
  {
    title: "Ferme solaire San Pedro",
    stage: "En validation",
    deadline: "Dossier final : 18 juin",
    progress: 78,
    tags: ["On-grid", "50 MWc"],
  },
  {
    title: "Pompage solaire Kolda",
    stage: "Scénarios comparés",
    deadline: "Livrable client : 05 juin",
    progress: 54,
    tags: ["Pompage", "Agricole"],
  },
  {
    title: "Microgrid école Lérici",
    stage: "Simulation stockage",
    deadline: "Comité : 27 mai",
    progress: 36,
    tags: ["Off-grid", "Batteries Li-ion"],
  },
];

const quickActions = [
  {
    title: "Créer un calcul on-grid",
    description: "Importer les données de consommation + PVGIS",
    href: "/dashboard/nouveau?type=on-grid",
  },
  {
    title: "Ajouter un scénario pompage",
    description: "Sélectionner la pompe et les courbes hydrauliques",
    href: "/dashboard/nouveau?type=pompage",
  },
  {
    title: "Inviter un collaborateur",
    description: "Accorder un accès projet ou global",
    href: "/dashboard/profil?tab=equipe",
  },
];

const insights = [
  {
    title: "Économie générée ce mois-ci",
    value: "21 400 €",
    delta: "+18%",
    detail: "Basé sur 9 projets finalisés",
  },
  {
    title: "CO₂ évité (previsionnel)",
    value: "312 t",
    delta: "+9%",
    detail: "Mise à jour au 12/05",
  },
  {
    title: "Clients actifs",
    value: "34",
    delta: "+3",
    detail: "Nouveaux comptes entreprises",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-12">
      <header className="flex flex-col gap-6 border-b border-slate-100 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
            Tableau de bord
          </p>
          <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
            Bonjour Jade, voici la performance de vos projets.
          </h1>
          <p className="text-sm text-slate-500">
            Données synchronisées il y a 8 minutes. Pensez à lancer les recalculs après
            tout changement terrain.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href="/dashboard/nouveau"
            className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2.5 font-semibold text-white shadow shadow-emerald-200 transition hover:bg-emerald-600"
          >
            Nouvelle note de calcul
          </a>
          <a
            href="/dashboard/projets"
            className="inline-flex items-center justify-center rounded-full border border-emerald-200 px-5 py-2.5 font-semibold text-emerald-600 transition hover:border-emerald-400 hover:text-emerald-700"
          >
            Exporter tous les projets
          </a>
        </div>
      </header>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-3xl border border-slate-100 bg-gradient-to-br from-white via-white to-emerald-50/60 p-6 shadow-inner shadow-emerald-100"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              {stat.label}
            </p>
            <div className="mt-4 flex items-end justify-between">
              <p className="text-3xl font-semibold text-slate-900">{stat.value}</p>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                {stat.trend}
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-500">{stat.helper}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/80">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Pipeline de projets
            </h2>
            <a href="/dashboard/projets" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
              Voir tous
            </a>
          </div>
          <div className="mt-6 space-y-4">
            {pipelines.map((project) => (
              <div
                key={project.title}
                className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5 transition hover:border-emerald-200 hover:bg-white"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                      {project.stage}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600">
                    {project.deadline}
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-2 flex-1 rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-slate-500">
                    {project.progress}%
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-emerald-600">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-emerald-500/10 px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/60">
            <h2 className="text-lg font-semibold text-slate-900">Actions rapides</h2>
            <div className="mt-4 space-y-3">
              {quickActions.map((action) => (
                <a
                  key={action.title}
                  href={action.href}
                  className="flex flex-col gap-1 rounded-2xl border border-emerald-50 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-700 transition hover:-translate-y-1 hover:bg-emerald-100"
                >
                  <span className="font-semibold">{action.title}</span>
                  <span className="text-xs text-emerald-600/80">
                    {action.description}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-gradient-to-br from-white via-white to-emerald-50/60 p-6 shadow-inner shadow-emerald-100/60">
            <h2 className="text-lg font-semibold text-slate-900">Indicateurs clés</h2>
            <div className="mt-4 space-y-4">
              {insights.map((insight) => (
                <div key={insight.title} className="rounded-2xl border border-white bg-white/60 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                    {insight.title}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-2xl font-semibold text-slate-900">
                      {insight.value}
                    </p>
                    <span className="text-xs font-semibold text-emerald-600">
                      {insight.delta}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{insight.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/60">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Journal des opérations
            </h2>
            <p className="text-xs text-slate-500">
              Historique des dernières actions sur vos projets.
            </p>
          </div>
          <a href="/dashboard/projets?tab=journal" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
            Voir le journal complet
          </a>
        </div>
        <div className="mt-6 space-y-3 text-sm text-slate-600">
          <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-slate-50 p-3">
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
              14:12
            </span>
            <p>
              Jade a validé le rapport financier du projet{" "}
              <span className="font-semibold text-slate-900">
                Ferme solaire San Pedro
              </span>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-slate-50 p-3">
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
              13:45
            </span>
            <p>
              Fichier de mesure importé par{" "}
              <span className="font-semibold text-slate-900">Malick</span> pour le
              projet Microgrid école Lérici.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-slate-50 p-3">
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
              12:28
            </span>
            <p>
              Nouveau scénario pompe submersible créé par{" "}
              <span className="font-semibold text-slate-900">Nina</span>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
