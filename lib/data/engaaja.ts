import type {
  EngaajaDashboardData,
  TimeSeriesPoint
} from "@/lib/dashboard-types";
import type { Firestore } from "firebase/firestore";
import { collection, getCountFromServer, query, where } from "firebase/firestore";

export type FirestoreLike = Firestore;

const mockGrowth: TimeSeriesPoint[] = [
  { label: "Jan", value: 12 },
  { label: "Fev", value: 18 },
  { label: "Mar", value: 24 },
  { label: "Abr", value: 32 },
  { label: "Mai", value: 45 },
  { label: "Jun", value: 62 }
];

const mockEngaajaDashboard: EngaajaDashboardData = {
  metrics: [
    {
      id: "companies",
      label: "Empresas cadastradas",
      value: "86",
      helperText: "Contas criadas no Engaaja"
    },
    {
      id: "surveys-total",
      label: "Enquetes criadas",
      value: "1.928",
      helperText: "Histórico total de enquetes"
    },
    {
      id: "surveys-active",
      label: "Enquetes ativas",
      value: "128",
      helperText: "Disparadas nos últimos 30 dias"
    },
    {
      id: "responses-total",
      label: "Respostas coletadas",
      value: "34.215",
      helperText: "Total de respostas recebidas"
    }
  ],
  surveyGrowth: mockGrowth
};

type GetEngaajaDashboardOptions = {
  firestore?: FirestoreLike;
};

export async function getEngaajaDashboardData(
  options?: GetEngaajaDashboardOptions
): Promise<EngaajaDashboardData> {
  if (!options?.firestore) {
    // Fallback para ambiente sem Firestore configurado.
    return mockEngaajaDashboard;
  }

  const db = options.firestore;

  const companiesQuery = query(
    collection(db, "users"),
    where("accountType", "==", "commercial")
  );

  const [companiesSnap, pollsSnap] = await Promise.all([
    getCountFromServer(companiesQuery),
    getCountFromServer(collection(db, "polls"))
  ]);

  const companiesCount = companiesSnap.data().count;
  const pollsCount = pollsSnap.data().count;

  const metrics: EngaajaDashboardData["metrics"] = [
    {
      id: "companies",
      label: "Empresas cadastradas",
      value: companiesCount.toLocaleString("pt-BR"),
      helperText: "Contas criadas no Engaaja"
    },
    {
      id: "surveys-total",
      label: "Enquetes criadas",
      value: pollsCount.toLocaleString("pt-BR"),
      helperText: "Histórico total de enquetes"
    },
    {
      id: "surveys-active",
      label: "Enquetes ativas",
      value: "—",
      helperText:
        "Ativas nos últimos 30 dias (calcular via filtro em campanhas futuras)"
    },
    {
      id: "responses-total",
      label: "Respostas coletadas",
      value: "—",
      helperText: "Total de respostas (agregado futuro)"
    }
  ];

  return {
    metrics,
    surveyGrowth: mockGrowth
  };
}

