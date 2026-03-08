import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex w-full flex-col gap-6 md:gap-8">
      <section className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Overview
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
          Bem-vindo ao painel administrativo
        </h1>
        <p className="max-w-xl text-sm text-slate-400">
          Acesse os dashboards do Engaaja e do Chaama para visualizar métricas,
          comportamento dos usuários e acompanhar a saúde dos produtos.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link href="/admin" className="card card-hover flex flex-col justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-slate-300 ring-1 ring-slate-800/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Painel central</span>
            </div>
            <h2 className="text-lg font-semibold text-slate-50">
              Área Administrativa
            </h2>
            <p className="text-sm text-slate-400">
              Navegue pelos dashboards dos produtos Engaaja e Chaama e acompanhe
              suas principais métricas em um só lugar.
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
            <span>Entrar na área admin</span>
            <span className="rounded-full bg-slate-900/90 px-2 py-1 text-[11px] text-slate-300">
              /admin
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}

