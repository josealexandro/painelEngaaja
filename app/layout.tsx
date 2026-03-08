import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Painel Admin - Engaaja & Chaama",
  description: "Dashboard administrativo para Engaaja e Chaama"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-slate-800/80 bg-gradient-to-br from-slate-900/90 via-slate-950 to-black/90">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                  Painel Admin
                </div>
                <p className="mt-1 text-sm font-medium text-slate-100">
                  Engaaja &amp; Chaama
                </p>
              </div>
              <div className="hidden items-center gap-3 rounded-full border border-slate-800/80 bg-slate-900/60 px-3 py-1.5 text-xs text-slate-400 md:flex">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>Ambiente de visualização de dados</span>
              </div>
            </div>
          </header>

          <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-6 md:px-6 md:py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

