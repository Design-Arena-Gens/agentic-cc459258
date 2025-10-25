import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Green Energy | Calculs solaires simplifiés",
    template: "%s | Green Energy",
  },
  description:
    "Optimisez vos projets solaires avec des calculs on-grid, off-grid et pompage, pensés pour les équipes techniques.",
  keywords: [
    "énergie solaire",
    "calcul solaire",
    "on-grid",
    "off-grid",
    "pompage solaire",
    "green energy",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-gradient-to-b from-slate-50 via-white to-emerald-50 text-slate-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
