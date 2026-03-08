# Painel Admin - Engaaja & Chaama

Painel administrativo em **Next.js (App Router)** para visualização de métricas de dois sistemas:

- **Engaaja**: SaaS de enquetes e insights
- **Chaama**: Plataforma de cadastro de trabalhadores

Este projeto é apenas o painel admin, separado dos sistemas principais. Neste momento ele não tem autenticação nem integrações reais com Firebase/Firestore (apenas layout pronto para receber dados).

## Rotas principais

- `/admin` - Tela inicial do painel, com dois cards:
  - **Engaaja** - descrição: SaaS de enquetes e insights
  - **Chaama** - descrição: Plataforma de cadastro de trabalhadores
- `/admin/engaaja` - Dashboard com cards de métricas e grid responsivo
- `/admin/chaama` - Dashboard com cards de métricas e grid responsivo

## Tecnologias

- Next.js 14 (App Router)
- React 18
- TypeScript

## Como rodar

No diretório do projeto:

```bash
npm install
npm run dev
```

Abra `http://localhost:3000` no navegador.

# painelEngaaja
