import type { ReactNode } from "react";
import Link from "next/link";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-[240px,1fr] md:gap-6">
      <aside className="h-max rounded-2xl border border-slate-800/80 bg-gradient-to-b from-slate-950/70 via-slate-950 to-black/90 p-4 md:sticky md:top-6">
        <div className="border-b border-slate-800/80 pb-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
            Admin
          </span>
        </div>
        <nav className="mt-3 flex flex-col gap-1.5 text-sm">
          <Link
            href="/admin"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-slate-200 transition-colors hover:bg-slate-900/80 hover:text-slate-50"
          >
            <span>Visão geral</span>
          </Link>
          <Link
            href="/admin/engaaja"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-slate-200 transition-colors hover:bg-slate-900/80 hover:text-slate-50"
          >
            <span>Engaaja</span>
            <span className="badge">SaaS</span>
          </Link>
          <Link
            href="/admin/chaama"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-slate-200 transition-colors hover:bg-slate-900/80 hover:text-slate-50"
          >
            <span>Chaama</span>
            <span className="badge badge-secondary">Plataforma</span>
          </Link>
        </nav>
      </aside>
      <section className="min-w-0">{children}</section>
    </div>
  );
}

