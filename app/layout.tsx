import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Dashboard Bénin — Données Ouvertes",
  description: "Visualisation des données économiques, démographiques et climatiques du Bénin.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col">
        <div className="flag-strip w-full" />

        <header className="bg-[#0f2d5e] text-white sticky top-0 z-50 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-7 h-7 rounded overflow-hidden border border-white/20 flex-shrink-0">
                <div className="h-full flex">
                  <div className="w-1/3 bg-[#008751]" />
                  <div className="flex flex-col w-2/3">
                    <div className="flex-1 bg-[#FCD116]" />
                    <div className="flex-1 bg-[#E8112D]" />
                  </div>
                </div>
              </div>
              <span className="font-display font-semibold text-sm">
                Bénin — Données Ouvertes
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1 text-sm">
              {[
                ["Aperçu",      "/"],
                ["Économie",    "/economie"],
                ["Démographie", "/demographie"],
                ["Climat",      "/climat"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-8">
          {children}
        </main>

        <footer className="bg-[#0f2d5e] text-slate-400 text-xs text-center py-4 mt-8">
          © 2026 Dashboard Bénin — Données à titre indicatif · Réalisé par{" "}
          <span className="text-slate-200">Aquilas KIKISSAGBE</span>
        </footer>
      </body>
    </html>
  );
}
