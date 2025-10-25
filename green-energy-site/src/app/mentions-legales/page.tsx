import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function MentionsLegalesPage() {
  return (
    <>
      <SiteHeader />
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-24 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-semibold text-slate-900">Mentions légales</h1>
        <p className="text-sm text-slate-600">
          Ce site est une démonstration conçue pour présenter la plateforme Green Energy.
          Les contenus affichés sont fictifs et destinés à illustrer les fonctionnalités
          d&apos;un outil de calcul de projets solaires.
        </p>
        <div className="space-y-4 text-sm text-slate-600">
          <p>
            <strong>Éditeur :</strong> Green Energy SAS, 9 rue de la Transition, 75000 Paris.
          </p>
          <p>
            <strong>Contact :</strong> contact@greenenergy.com • +33 1 23 45 67 89
          </p>
          <p>
            <strong>Hébergement :</strong> Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789.
          </p>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
