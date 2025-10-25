"use client";

import { useState } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

type AuthMode = "signin" | "signup";

const tabLabels: Record<AuthMode, string> = {
  signin: "Se connecter",
  signup: "Créer un compte",
};

export default function ConnexionPage() {
  const [mode, setMode] = useState<AuthMode>("signin");
  const isSignIn = mode === "signin";

  return (
    <>
      <SiteHeader />
      <main className="relative min-h-[calc(100vh-80px)] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.2),transparent_60%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.15),transparent_60%)]" />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-24 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
          <div className="max-w-xl space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-emerald-600">
              Espace client
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
              Accédez à vos calculs solaires et collaborez avec vos équipes.
            </h1>
            <p className="text-base text-slate-600">
              Un seul espace pour retrouver vos projets, notes de calculs PDF, scénarios
              comparatifs et rapports financiers. Gérez vos équipes, suivez les statuts
              et partagez les résultats en quelques clics.
            </p>
            <ul className="mx-auto grid max-w-md gap-3 text-left text-sm text-slate-600 lg:mx-0">
              <li className="flex items-start gap-3 rounded-2xl bg-white/80 p-3 shadow-sm">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span>Connexion sécurisée avec double authentification optionnelle.</span>
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-white/80 p-3 shadow-sm">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span>Sauvegarde automatique des versions et historique complet.</span>
              </li>
              <li className="flex items-start gap-3 rounded-2xl bg-white/80 p-3 shadow-sm">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <span>Exports rapides vers vos clients et partenaires financiers.</span>
              </li>
            </ul>
          </div>

          <div className="mt-16 w-full max-w-md lg:mt-0">
            <div className="relative rounded-3xl border border-emerald-100 bg-white/80 p-1 shadow-2xl shadow-emerald-100 backdrop-blur">
              <div className="absolute inset-x-10 -top-6 flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-600 shadow-md shadow-emerald-100">
                <span>Green Energy</span>
              </div>
              <div className="grid grid-cols-2 rounded-2xl bg-slate-50 p-1 text-sm font-semibold text-slate-500">
                {(Object.keys(tabLabels) as AuthMode[]).map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setMode(value)}
                    className={`rounded-2xl px-4 py-3 transition ${
                      mode === value
                        ? "bg-white text-emerald-600 shadow"
                        : "hover:text-emerald-500"
                    }`}
                  >
                    {tabLabels[value]}
                  </button>
                ))}
              </div>

              <form className="space-y-5 p-8">
                {!isSignIn && (
                  <div className="space-y-2">
                    <label htmlFor="company" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Nom de l&apos;organisation
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Ex : SunPartners"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                    />
                  </div>
                )}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Email professionnel
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="prenom.nom@company.com"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="password" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Mot de passe
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                    required
                  />
                </div>
                {!isSignIn && (
                  <div className="space-y-2">
                    <label htmlFor="passwordConfirm" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Confirmation
                    </label>
                    <input
                      id="passwordConfirm"
                      name="passwordConfirm"
                      type="password"
                      placeholder="••••••••"
                      className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                      required
                    />
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded border-slate-300 text-emerald-500 focus:ring-emerald-400" />
                    <span>Se souvenir de moi</span>
                  </label>
                  {isSignIn && (
                    <Link href="/reinitialiser" className="font-semibold text-emerald-500 hover:text-emerald-600">
                      Mot de passe oublié ?
                    </Link>
                  )}
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600"
                >
                  {isSignIn ? "Se connecter" : "Créer un compte"}
                </button>

                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-3 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:border-emerald-200 hover:text-emerald-600"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs font-semibold text-white">
                    G
                  </span>
                  Continuer avec Google
                </button>

                <p className="text-center text-xs text-slate-400">
                  En continuant, vous acceptez nos{" "}
                  <Link href="/conditions" className="text-emerald-500 hover:text-emerald-600">
                    conditions d&apos;utilisation
                  </Link>{" "}
                  et notre{" "}
                  <Link href="/confidentialite" className="text-emerald-500 hover:text-emerald-600">
                    politique de confidentialité
                  </Link>
                  .
                </p>
              </form>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
