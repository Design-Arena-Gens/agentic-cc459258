const projects = [
  {
    name: "Ferme solaire San Pedro",
    type: "On-grid",
    power: "50 MWc",
    status: "En validation",
    updatedAt: "18 mai 2024",
  },
  {
    name: "Microgrid école Lérici",
    type: "Off-grid",
    power: "250 kWc",
    status: "Simulation stockage",
    updatedAt: "16 mai 2024",
  },
  {
    name: "Pompage solaire Kolda",
    type: "Pompage",
    power: "150 m³/jour",
    status: "Scénarios comparés",
    updatedAt: "15 mai 2024",
  },
];

export default function DashboardProjectsPage() {
  return (
    <div className="space-y-8">
      <header className="border-b border-slate-100 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Mes projets
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">
          Consultez vos projets solaires
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Suivez l&apos;avancement, les responsables et les prochaines actions à réaliser.
        </p>
      </header>

      <section className="space-y-4">
        {projects.map((project) => (
          <article
            key={project.name}
            className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/60 transition hover:-translate-y-1 hover:border-emerald-200"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">{project.name}</h2>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {project.type}
                </p>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-600">
                Dernière mise à jour : {project.updatedAt}
              </span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3 text-sm text-slate-600">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Taille du projet
                </p>
                <p className="mt-2 font-semibold text-slate-900">{project.power}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Statut
                </p>
                <p className="mt-2 font-semibold text-slate-900">{project.status}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Actions
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
                  <button className="rounded-full border border-emerald-200 px-4 py-2 text-emerald-600 transition hover:border-emerald-400 hover:text-emerald-700">
                    Ouvrir le calcul
                  </button>
                  <button className="rounded-full border border-slate-200 px-4 py-2 text-slate-600 transition hover:border-slate-300">
                    Export PDF
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
