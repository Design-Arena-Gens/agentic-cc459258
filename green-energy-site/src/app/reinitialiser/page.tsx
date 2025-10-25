import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function ReinitialiserPage() {
  return (
    <>
      <SiteHeader />
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(16,185,129,0.2),transparent_55%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.15),transparent_60%)]" />
        <div className="relative mx-auto max-w-lg space-y-6 px-4 py-24 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold text-slate-900">
            Réinitialisation du mot de passe
          </h1>
          <p className="text-sm text-slate-600">
            Indiquez l&apos;adresse e-mail utilisée lors de votre inscription. Nous vous
            enverrons un lien sécurisé pour définir un nouveau mot de passe.
          </p>
          <form className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm shadow-emerald-100/60">
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Email professionnel
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="prenom.nom@company.com"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow shadow-emerald-200 transition hover:bg-emerald-600"
            >
              Envoyer le lien de réinitialisation
            </button>
            <p className="text-center text-xs text-slate-500">
              Vous vous souvenez de votre mot de passe ?{" "}
              <Link href="/connexion" className="text-emerald-600 hover:text-emerald-700">
                Retour à la connexion
              </Link>
            </p>
          </form>
        </div>
      </div>
      <SiteFooter />
    </>
  );
}
