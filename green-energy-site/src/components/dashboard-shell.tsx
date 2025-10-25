"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

const navItems = [
  { label: "Accueil", href: "/dashboard" },
  { label: "Mes projets", href: "/dashboard/projets" },
  { label: "Nouveau calcul", href: "/dashboard/nouveau" },
  { label: "Profil", href: "/dashboard/profil" },
  { label: "Déconnexion", href: "/" },
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-100/60">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:py-14 lg:px-8">
        <aside className="lg:sticky lg:top-10 lg:h-[calc(100vh-4rem)] lg:w-72">
          <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-lg shadow-emerald-100">
            <div className="border-b border-emerald-50 bg-emerald-500/10 px-6 py-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-sm font-semibold text-white shadow shadow-emerald-300">
                  GE
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Green Energy
                  </p>
                  <p className="text-xs text-slate-500">Bureau d&apos;études</p>
                </div>
              </div>
            </div>
            <nav className="flex flex-1 flex-col gap-2 px-3 py-6 text-sm font-medium text-slate-600">
              {navItems.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition ${
                      isActive
                        ? "bg-emerald-500/10 text-emerald-600 shadow-inner shadow-emerald-200"
                        : "hover:bg-emerald-500/5 hover:text-emerald-600"
                    }`}
                  >
                    <span className="text-xs uppercase tracking-[0.2em]">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-emerald-50 p-6 text-xs text-slate-400">
              Version 1.0 • Dernière mise à jour il y a 2 jours
            </div>
          </div>
        </aside>
        <section className="flex-1">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-emerald-100/40 sm:p-8">
            {children}
          </div>
        </section>
      </div>
    </div>
  );
}
