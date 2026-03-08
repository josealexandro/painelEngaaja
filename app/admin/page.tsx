import Link from "next/link";
import { getEngaajaDashboardData } from "@/lib/data/engaaja";
import { getChaamaDashboardData } from "@/lib/data/chaama";
import { engaajaApp, chaamaApp } from "@/lib/firebase-app";
import { getFirestore } from "firebase/firestore";

export default async function AdminPage() {
  const [engaajaData, chaamaData] = await Promise.all([
    getEngaajaDashboardData({ firestore: getFirestore(engaajaApp) }),
    getChaamaDashboardData({ firestore: getFirestore(chaamaApp) })
  ]);

  const engaajaCompanies = engaajaData.metrics.find((m) => m.id === "companies");
  const engaajaPolls = engaajaData.metrics.find((m) => m.id === "surveys-total");
  const engaajaResponses = engaajaData.metrics.find(
    (m) => m.id === "responses-total"
  );
  const chaamaWorkers = chaamaData.metrics.find((m) => m.id === "workers-total");
  const chaamaWeek = chaamaData.metrics.find((m) => m.id === "workers-week");
  const chaamaContacts = chaamaData.metrics.find((m) => m.id === "contacts");

  return (
    <div className="flex w-full flex-col gap-6 md:gap-7">
      <section className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Painel
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
          Visão geral dos produtos
        </h1>
        <p className="max-w-xl text-sm text-slate-400">
          Escolha um produto para explorar seus indicadores de uso, crescimento e
          engajamento em tempo real.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link href="/admin/engaaja" className="card card-hover flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Produto
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-50">
                Engaaja
              </h2>
            </div>
            <span className="badge">SaaS</span>
          </div>
          <p className="text-sm text-slate-400">
            SaaS de enquetes e insights. Visualize métricas de participação,
            campanhas e engajamento.
          </p>
          <div className="mt-2 grid grid-cols-3 gap-3 text-xs text-slate-400">
            <div>
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                Empresas
              </div>
              <div className="text-sm font-semibold text-slate-100">
                {engaajaCompanies?.value ?? "—"}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                Enquetes
              </div>
              <div className="text-sm font-semibold text-slate-100">
                {engaajaPolls?.value ?? "—"}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                Respostas
              </div>
              <div className="text-sm font-semibold text-emerald-300">
                {engaajaResponses?.value ?? "—"}
              </div>
            </div>
          </div>
        </Link>

        <Link href="/admin/chaama" className="card card-hover flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Produto
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-50">
                Chaama
              </h2>
            </div>
            <span className="badge badge-secondary">Plataforma</span>
          </div>
          <p className="text-sm text-slate-400">
            Plataforma de cadastro de trabalhadores. Acompanhe cadastros,
            disponibilidade e atividade.
          </p>
          <div className="mt-2 grid grid-cols-3 gap-3 text-xs text-slate-400">
            <div>
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                Trabalhadores
              </div>
              <div className="text-sm font-semibold text-slate-100">
                {chaamaWorkers?.value ?? "—"}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                Semana
              </div>
              <div className="text-sm font-semibold text-emerald-300">
                {chaamaWeek?.value ?? "—"}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wide text-slate-500">
                Contatos
              </div>
              <div className="text-sm font-semibold text-sky-300">
                {chaamaContacts?.value ?? "—"}
              </div>
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
}

