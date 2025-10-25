import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function ConditionsPage() {
  return (
    <>
      <SiteHeader />
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-24 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-slate-900">
          Conditions d&apos;utilisation
        </h1>
        <p className="text-sm text-slate-600">
          Ces conditions décrivent le cadre d&apos;utilisation de la plateforme Green Energy.
          Elles sont fournies à titre indicatif dans le cadre de cette démonstration.
        </p>
        <section className="space-y-4 text-sm text-slate-600">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              1. Objet du service
            </h2>
            <p>
              La plateforme permet de réaliser des calculs on-grid, off-grid et pompage
              solaire, d&apos;organiser les projets associés et de générer des rapports.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              2. Responsabilité
            </h2>
            <p>
              Les résultats de calcul sont fournis à titre indicatif et doivent être
              vérifiés par un expert avant toute décision de mise en œuvre.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              3. Données personnelles
            </h2>
            <p>
              Les données renseignées sont utilisées uniquement pour gérer les projets et ne
              sont pas cédées à des tiers sans consentement.
            </p>
          </div>
        </section>
      </div>
      <SiteFooter />
    </>
  );
}
