import { getChaamaDashboardData } from "@/lib/data/chaama";
import { chaamaApp } from "@/lib/firebase-app";
import { getFirestore } from "firebase/firestore";

export default async function ChaamaDashboardPage() {
  const db = getFirestore(chaamaApp);
  const { metrics } = await getChaamaDashboardData({ firestore: db });
  return (
    <div className="flex w-full flex-col gap-6 md:gap-7">
      <section className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Chaama
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
          Dashboard de trabalhadores
        </h1>
        <p className="max-w-xl text-sm text-slate-400">
          Visão geral das principais métricas do Chaama. Layout pronto para
          receber dados reais do Firestore da plataforma de trabalhadores.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.id} className="card flex flex-col gap-1.5">
            <div className="metric-label">{metric.label}</div>
            <div className="metric-value">{metric.value}</div>
            {metric.helperText ? (
              <div className="metric-subtext">{metric.helperText}</div>
            ) : null}
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="card flex flex-col gap-2">
          <h2 className="text-sm font-semibold text-slate-50">
            Engajamento dos trabalhadores
          </h2>
          <p className="text-sm text-slate-400">
            Espaço para acompanhar métricas de engajamento como taxas de
            resposta, atualização de perfil e aceite de convites, usando dados
            em tempo real do Firestore.
          </p>
        </div>

        <div className="card flex flex-col gap-2">
          <h2 className="text-sm font-semibold text-slate-50">Próximos passos</h2>
          <p className="text-sm text-slate-400">
            Conectar as métricas acima às coleções de trabalhadores, perfis e
            contatos no Firestore, adicionando filtros por região, área de
            atuação e período.
          </p>
        </div>
      </section>
    </div>
  );
}

