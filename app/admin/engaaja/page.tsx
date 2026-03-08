import { getEngaajaDashboardData } from "@/lib/data/engaaja";
import { engaajaApp } from "@/lib/firebase-app";
import { getFirestore } from "firebase/firestore";

export default async function EngaajaDashboardPage() {
  const db = getFirestore(engaajaApp);
  const { metrics, surveyGrowth } = await getEngaajaDashboardData({
    firestore: db
  });
  const maxValue = Math.max(...surveyGrowth.map((d) => d.value));

  return (
    <div className="flex w-full flex-col gap-6 md:gap-7">
      <section className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          Engaaja
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
          Dashboard de enquetes
        </h1>
        <p className="max-w-xl text-sm text-slate-400">
          Visão geral das principais métricas do Engaaja. Dados ainda estáticos,
          com layout pronto para receber informações do Firestore.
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

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr),minmax(0,1fr)]">
        <div className="card flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-slate-50">
              Crescimento de enquetes
            </h2>
            <span className="rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-400 ring-1 ring-slate-800/80">
              Últimos 6 meses
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Exemplo de crescimento mensal de enquetes criadas. Este gráfico pode
            futuramente ser alimentado por dados reais de criação de enquetes.
          </p>

          <div className="chart-shell">
            <div className="chart-bars">
              {surveyGrowth.map((point) => (
                <div key={point.label} className="chart-bar-wrapper">
                  <div
                    className="chart-bar"
                    style={{
                      height: `${(point.value / maxValue) * 100}%`
                    }}
                  />
                  <span className="chart-bar-label">{point.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card flex flex-col gap-2">
          <h2 className="text-sm font-semibold text-slate-50">Próximos passos</h2>
          <p className="text-sm text-slate-400">
            Conectar este dashboard ao Firestore do Engaaja, definindo consultas
            para empresas, enquetes e respostas, além de filtros por período e
            segmentos.
          </p>
        </div>
      </section>
    </div>
  );
}

