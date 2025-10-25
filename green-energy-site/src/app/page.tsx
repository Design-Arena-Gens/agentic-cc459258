import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  const services = [
    {
      title: "Calcul On-grid",
      description:
        "Estimez votre production et votre autoconsommation pour les systèmes raccordés au réseau.",
      points: [
        "Dimensionnement photovoltaïque",
        "Analyse des profils de consommation",
        "Simulation de rentabilité",
      ],
    },
    {
      title: "Calcul Off-grid",
      description:
        "Concevez vos installations autonomes avec une précision accrue pour les sites isolés.",
      points: [
        "Dimensionnement batteries & stockage",
        "Analyse des ressources solaires locales",
        "Gestion intelligente des charges",
      ],
    },
    {
      title: "Pompage solaire",
      description:
        "Optimisez vos systèmes de pompage à énergie solaire pour l'agriculture et l'industrie.",
      points: [
        "Courbes hydrauliques & débits",
        "Sélection des pompes adaptées",
        "Estimation des coûts d'exploitation",
      ],
    },
  ];

  const pillars = [
    {
      title: "Économie",
      content:
        "Réduisez le temps d'étude de 60 % grâce à des parcours guidés et des modèles prêts à l'emploi.",
    },
    {
      title: "Fiabilité",
      content:
        "Chaque calcul repose sur des bibliothèques vérifiées et des hypothèses conformes aux normes IEC.",
    },
    {
      title: "Durabilité",
      content:
        "Projetez l'empreinte carbone évitée et les gains énergétiques sur 25 ans pour chaque projet.",
    },
  ];

  const testimonials = [
    {
      name: "Claire Dupont",
      role: "Responsable études, Solaria",
      quote:
        "Nous pouvons générer une note de calcul complète en moins de 15 minutes. L'équipe est conquise.",
    },
    {
      name: "Lamine Ouattara",
      role: "Ingénieur énergie, Sahel Power",
      quote:
        "La partie pompage solaire est un game changer pour nos projets agricoles hors-réseau.",
    },
    {
      name: "Julie Bernard",
      role: "CEO, SunPartners",
      quote:
        "Un outil intuitif, fiable et ready-to-share avec nos clients finaux. Je recommande sans hésitation.",
    },
  ];

  const partners = ["VoltEdge", "Solaris Labs", "EnergiX", "Sunrise Partners"];

  return (
    <>
      <SiteHeader />
      <main className="relative overflow-hidden">
        <section className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 pb-24 pt-16 sm:px-6 lg:px-8">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.18),transparent_55%),radial-gradient(circle_at_85%_30%,rgba(59,130,246,0.12),transparent_55%)]" />
          <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600 shadow-sm shadow-emerald-200">
                Performance solaire
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Optimisez vos projets solaires facilement.
              </h1>
              <p className="max-w-xl text-lg leading-8 text-slate-600">
                Centralisez vos calculs on-grid, off-grid et pompage solaire dans un
                tableau de bord unique. Automatisation des scénarios, exports PDF et
                collaboration en temps réel.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/dashboard/nouveau"
                  className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-300 transition hover:translate-y-0.5 hover:bg-emerald-600"
                >
                  Créer une note de calcul
                </Link>
                <Link
                  href="/#services"
                  className="inline-flex items-center justify-center rounded-full border border-emerald-500/40 px-6 py-3 text-sm font-semibold text-emerald-600 transition hover:border-emerald-500 hover:text-emerald-700"
                >
                  Découvrir nos services
                </Link>
              </div>
              <dl className="grid max-w-xl grid-cols-2 gap-6 text-sm text-slate-600 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm">
                  <dt className="text-xs uppercase tracking-wide text-slate-400">
                    Projets modélisés
                  </dt>
                  <dd className="mt-2 text-2xl font-semibold text-slate-900">+1200</dd>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm">
                  <dt className="text-xs uppercase tracking-wide text-slate-400">
                    Temps gagné
                  </dt>
                  <dd className="mt-2 text-2xl font-semibold text-slate-900">60%</dd>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm">
                  <dt className="text-xs uppercase tracking-wide text-slate-400">
                    Satisfaction
                  </dt>
                  <dd className="mt-2 text-2xl font-semibold text-slate-900">4.9/5</dd>
                </div>
              </dl>
            </div>
            <div className="relative">
              <div className="absolute -left-10 -top-10 hidden h-24 w-24 rounded-full bg-emerald-200/60 blur-2xl lg:block" />
              <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-slate-950/90 text-white shadow-2xl shadow-emerald-200">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546707012-c46675f12716?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
                <div className="relative space-y-6 p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-sm uppercase tracking-[0.3em] text-emerald-200">
                      Aperçu projet
                    </span>
                    <span className="rounded-full border border-white/20 px-3 py-1 text-xs text-emerald-100">
                      Projet solaire 150 kWc
                    </span>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                      Production annuelle
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-white">
                      215 MWh
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      Optimisation de l&apos;inclinaison + stockage hybride
                    </p>
                  </div>
                  <div className="grid gap-4 rounded-2xl bg-white/5 p-6 backdrop-blur">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                      mix énergétique
                    </p>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-xs text-slate-200">
                          <span>Autoconsommation</span>
                          <span>72%</span>
                        </div>
                        <div className="mt-1 h-2 rounded-full bg-white/20">
                          <div className="h-full w-[72%] rounded-full bg-emerald-400" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-200">
                          <span>Injection réseau</span>
                          <span>18%</span>
                        </div>
                        <div className="mt-1 h-2 rounded-full bg-white/20">
                          <div className="h-full w-[18%] rounded-full bg-sky-400" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs text-slate-200">
                          <span>Stockage</span>
                          <span>10%</span>
                        </div>
                        <div className="mt-1 h-2 rounded-full bg-white/20">
                          <div className="h-full w-[10%] rounded-full bg-amber-300" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="services"
          className="mx-auto mt-6 max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
              Nos services
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Trois modules pour couvrir tous vos scénarios solaires
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Des calculateurs spécialisés, adaptés aux contraintes du terrain, avec
              export automatisé des rapports.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-emerald-100/60 bg-white/80 p-8 shadow-lg shadow-emerald-100 transition hover:-translate-y-1 hover:bg-white"
              >
                <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-emerald-100 opacity-50 blur-3xl transition group-hover:opacity-80" />
                <div className="relative space-y-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-lg font-semibold text-emerald-600">
                    {service.title[0]}
                  </span>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600">{service.description}</p>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-6 max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
                Pourquoi nous choisir
              </p>
              <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
                Pensé pour les experts, adapté au terrain
              </h2>
              <p className="text-base text-slate-600">
                Nos outils ont été co-construits avec des ingénieurs énergéticiens,
                des installateurs et des bailleurs de fonds. Ils allient rigueur
                technique et expérience utilisateur soignée.
              </p>
              <div className="grid gap-6 md:grid-cols-3 md:gap-8">
                {pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-emerald-100 transition hover:-translate-y-1"
                  >
                    <h3 className="text-lg font-semibold text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-600">{pillar.content}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-500 opacity-20 blur-3xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white shadow-2xl shadow-emerald-200">
                <div className="grid gap-8 p-10">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      Collaboration
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-slate-900">
                      Invitez votre équipe, assignez des tâches et suivez les itérations
                      des calculs.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                    <p className="text-sm font-semibold text-slate-700">
                      Dossier &ldquo;Ferme solaire Nema&rdquo;
                    </p>
                    <ul className="mt-4 space-y-3 text-sm text-slate-600">
                      <li className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm">
                        <span>Simulation Off-grid</span>
                        <span className="text-xs text-emerald-500">Terminé</span>
                      </li>
                      <li className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm">
                        <span>Rapport financier</span>
                        <span className="text-xs text-amber-500">À valider</span>
                      </li>
                      <li className="flex items-center justify-between rounded-xl bg-white p-3 shadow-sm">
                        <span>Pompage solaire</span>
                        <span className="text-xs text-sky-500">En cours</span>
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6 text-sm text-emerald-700">
                    <p className="font-semibold">Automatisation</p>
                    <p className="mt-2">
                      Raccourcis pour recalculer instantanément vos projets en fonction
                      des nouvelles contraintes terrain.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-6 max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-500">
                Témoignages
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
                Les leaders de la transition énergétique nous font confiance
              </h2>
              <div className="mt-10 grid gap-6">
                {testimonials.map((testimonial) => (
                  <blockquote
                    key={testimonial.name}
                    className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-emerald-100"
                  >
                    <p className="text-base text-slate-600">&ldquo;{testimonial.quote}&rdquo;</p>
                    <footer className="mt-4 text-sm font-semibold text-slate-900">
                      {testimonial.name}
                      <span className="block text-xs font-normal text-slate-500">
                        {testimonial.role}
                      </span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-emerald-100 bg-white p-10 shadow-2xl shadow-emerald-100">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
                Partenaires
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6 text-base font-semibold text-slate-500 sm:grid-cols-2">
                {partners.map((partner) => (
                  <div
                    key={partner}
                    className="rounded-2xl border border-dashed border-emerald-100 bg-emerald-50/40 px-4 py-6 text-center uppercase tracking-wide text-emerald-600"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
