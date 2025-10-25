const calculators = [
  {
    type: "On-grid",
    description:
      "Dimensionnement raccordé réseau avec analyse profil de charges, autoconsommation et injection.",
    fields: [
      "Géolocalisation & irradiation (PVGIS)",
      "Profil de consommation horaire",
      "Configuration PV & onduleurs",
      "Hypothèses financières",
    ],
  },
  {
    type: "Off-grid",
    description:
      "Dimensionnement autonome avec stockage, groupes électrogènes secours et priorisation des charges.",
    fields: [
      "Courbes de charge critiques",
      "Capacité batteries & profondeur de décharge",
      "Production PV et gestion intelligente",
      "Stratégie de secours",
    ],
  },
  {
    type: "Pompage solaire",
    description:
      "Calcul hydraulique complet avec sélection des pompes et optimisation énergétique.",
    fields: [
      "Débit et hauteur manométrique",
      "Courbe de pompe & rendement",
      "Profil d'ensoleillement",
      "Volumes journaliers requis",
    ],
  },
];

export default function NouveauCalculPage() {
  return (
    <div className="space-y-10">
      <header className="space-y-2 border-b border-slate-100 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">
          Nouveau calcul
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Démarrez une nouvelle note de calcul
        </h1>
        <p className="text-sm text-slate-500">
          Sélectionnez le type de projet, complétez les données essentielles et
          générez une note de calcul prête à partager.
        </p>
      </header>

      <section className="rounded-3xl border border-slate-100 bg-slate-50/60 p-6 shadow-inner shadow-emerald-100/40">
        <ol className="grid gap-4 sm:grid-cols-3 text-sm font-semibold text-slate-500">
          <li className="rounded-2xl bg-white p-4 text-center shadow-sm shadow-emerald-100">
            1. Choix du scénario
          </li>
          <li className="rounded-2xl bg-white p-4 text-center shadow-sm shadow-emerald-100">
            2. Paramètres techniques
          </li>
          <li className="rounded-2xl bg-white p-4 text-center shadow-sm shadow-emerald-100">
            3. Export & partage
          </li>
        </ol>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {calculators.map((calculator) => (
          <div
            key={calculator.type}
            className="flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/80 transition hover:-translate-y-1 hover:border-emerald-200"
          >
            <div className="space-y-4">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
                {calculator.type.slice(0, 2)}
              </span>
              <h2 className="text-xl font-semibold text-slate-900">
                {calculator.type}
              </h2>
              <p className="text-sm text-slate-600">{calculator.description}</p>
              <ul className="space-y-2 text-sm text-slate-600">
                {calculator.fields.map((field) => (
                  <li key={field} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-500" />
                    <span>{field}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow shadow-emerald-200 transition hover:bg-emerald-600"
            >
              Démarrer
            </button>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <form className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/60">
          <h2 className="text-lg font-semibold text-slate-900">
            Informations générales
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Ajustez les champs puis générez votre note.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="projectName" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Nom du projet
              </label>
              <input
                id="projectName"
                name="projectName"
                type="text"
                placeholder="Ex : Centrale solaire Dakar"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="country" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Pays
              </label>
              <input
                id="country"
                name="country"
                type="text"
                placeholder="Sénégal"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="power" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Puissance cible (kWc)
              </label>
              <input
                id="power"
                name="power"
                type="number"
                placeholder="150"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="deadline" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Échéance
              </label>
              <input
                id="deadline"
                name="deadline"
                type="date"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>
          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Description
            </label>
            <textarea
              rows={4}
              placeholder="Précisez les contextes, contraintes et objectifs du projet."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 font-semibold text-white shadow shadow-emerald-200 transition hover:bg-emerald-600"
            >
              Générer la note
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-emerald-200 px-6 py-3 font-semibold text-emerald-600 transition hover:border-emerald-400 hover:text-emerald-700"
            >
              Enregistrer le brouillon
            </button>
          </div>
        </form>

        <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/60">
          <h2 className="text-lg font-semibold text-slate-900">
            Historique des versions
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Retrouvez les dernières générations de notes de calcul.
          </p>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            <li className="rounded-2xl bg-slate-50 p-3">
              <span className="font-semibold text-slate-900">
                Projet Hounslow - On-grid
              </span>
              <p className="text-xs text-slate-500">Mis à jour par Diane • 15 mai - 11:24</p>
            </li>
            <li className="rounded-2xl bg-slate-50 p-3">
              <span className="font-semibold text-slate-900">
                Village Béma - Pompage
              </span>
              <p className="text-xs text-slate-500">Mis à jour par Lamine • 14 mai - 17:02</p>
            </li>
            <li className="rounded-2xl bg-slate-50 p-3">
              <span className="font-semibold text-slate-900">
                Base vie Goma - Off-grid
              </span>
              <p className="text-xs text-slate-500">Mis à jour par Jade • 13 mai - 09:48</p>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
