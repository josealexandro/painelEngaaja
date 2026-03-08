import type { ChaamaDashboardData } from "@/lib/dashboard-types";
import type { Firestore } from "firebase/firestore";
import { collection, getCountFromServer, query, where } from "firebase/firestore";

export type FirestoreLike = Firestore;

const mockChaamaDashboard: ChaamaDashboardData = {
  metrics: [
    {
      id: "workers-total",
      label: "Trabalhadores cadastrados",
      value: "8.942",
      helperText: "Total na base do Chaama"
    },
    {
      id: "users-non-workers",
      label: "Usuários (não trabalhadores)",
      value: "—",
      helperText: "Contratantes ou outros perfis (tipo ≠ prestador)"
    },
    {
      id: "workers-week",
      label: "Novos trabalhadores na semana",
      value: "187",
      helperText: "Últimos 7 dias"
    },
    {
      id: "profile-views",
      label: "Visualizações de perfil",
      value: "3.482",
      helperText: "Perfis vistos nesta semana"
    },
    {
      id: "contacts",
      label: "Contatos realizados",
      value: "926",
      helperText: "Mensagens ou convites enviados"
    }
  ]
};

type GetChaamaDashboardOptions = {
  firestore?: FirestoreLike;
};

export async function getChaamaDashboardData(
  options?: GetChaamaDashboardOptions
): Promise<ChaamaDashboardData> {
  if (!options?.firestore) {
    // Fallback para ambiente sem Firestore configurado.
    return mockChaamaDashboard;
  }

  const db = options.firestore;

  const workersQuery = query(
    collection(db, "users"),
    where("tipo", "==", "prestador")
  );

  const nonWorkersQuery = query(
    collection(db, "users"),
    where("tipo", "!=", "prestador")
  );

  const [workersSnap, nonWorkersSnap] = await Promise.all([
    getCountFromServer(workersQuery),
    getCountFromServer(nonWorkersQuery)
  ]);

  const workersCount = workersSnap.data().count;
  const nonWorkersCount = nonWorkersSnap.data().count;

  const metrics: ChaamaDashboardData["metrics"] = [
    {
      id: "workers-total",
      label: "Trabalhadores cadastrados",
      value: workersCount.toLocaleString("pt-BR"),
      helperText: "Total na base do Chaama"
    },
    {
      id: "users-non-workers",
      label: "Usuários (não trabalhadores)",
      value: nonWorkersCount.toLocaleString("pt-BR"),
      helperText: "Contratantes ou outros perfis (tipo ≠ prestador)"
    },
    {
      id: "workers-week",
      label: "Novos trabalhadores na semana",
      value: "—",
      helperText:
        "Últimos 7 dias (calcular via filtro por data de criação futuramente)"
    },
    {
      id: "profile-views",
      label: "Visualizações de perfil",
      value: "—",
      helperText: "Perfis vistos nesta semana (agregado futuro)"
    },
    {
      id: "contacts",
      label: "Contatos realizados",
      value: "—",
      helperText: "Mensagens ou convites enviados (agregado futuro)"
    }
  ];

  return { metrics };
}

