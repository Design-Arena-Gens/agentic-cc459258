"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/#services", label: "À propos" },
  { href: "/#contact", label: "Contact" },
  { href: "/connexion", label: "Connexion" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "backdrop-blur border-b border-white/20 bg-white/75 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-lg font-semibold text-white shadow-lg shadow-emerald-200">
            GE
          </span>
          <div className="hidden flex-col text-sm font-semibold leading-tight sm:flex">
            <span>Green Energy</span>
            <span className="text-xs font-normal text-slate-500">
              Calculs solaires
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => {
            const isHashLink = item.href.includes("#");
            const isActive = isHashLink
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition hover:text-emerald-600 ${
                  isActive ? "text-emerald-600" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/dashboard/nouveau"
            className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:bg-emerald-600"
          >
            Créer une note
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          <span className="relative block h-6 w-6">
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded bg-slate-800 transition-all duration-300 ${
                menuOpen ? "rotate-45" : "translate-y-[-6px]"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded bg-slate-800 transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 rounded bg-slate-800 transition-all duration-300 ${
                menuOpen ? "-rotate-45" : "translate-y-[6px]"
              }`}
            />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="px-4 pb-6 md:hidden">
          <nav className="flex flex-col gap-3 rounded-2xl border border-white/40 bg-white/80 p-4 text-sm font-medium text-slate-600 shadow-xl shadow-emerald-100">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-emerald-600"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/dashboard/nouveau"
              className="rounded-full bg-emerald-500 px-4 py-2 text-center font-semibold text-white shadow hover:bg-emerald-600"
              onClick={() => setMenuOpen(false)}
            >
              Créer une note
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
