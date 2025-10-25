import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function ConfidentialitePage() {
  return (
    <>
      <SiteHeader />
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-24 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-slate-900">
          Politique de confidentialité
        </h1>
        <p className="text-sm text-slate-600">
          Green Energy accorde une importance particulière à la confidentialité des données.
          Le présent document explique la manière dont les informations sont collectées,
          utilisées et protégées dans le cadre de cette démonstration.
        </p>
        <section className="space-y-4 text-sm text-slate-600">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Données collectées
            </h2>
            <p>
              Nous collectons les informations que vous renseignez dans les formulaires :
              coordonnées, paramètres projet et préférences de notification.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Finalités
            </h2>
            <p>
              Les données sont utilisées pour fournir les calculs solaires, gérer les projets
              et vous notifier des évolutions. Elles ne sont pas vendues ni partagées.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Vos droits
            </h2>
            <p>
              Vous pouvez demander la rectification ou la suppression de vos données en
              contactant notre équipe support à l&apos;adresse : privacy@greenenergy.com.
            </p>
          </div>
        </section>
      </div>
      <SiteFooter />
    </>
  );
}
