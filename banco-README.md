# 🏦 Pluggy Banking Integration

Plataforma de integração bancária brasileira usando Pluggy.ai com análise financeira e gestão de documentos.

## 🚀 Quick Start

```bash
npm install          # Instalar dependências
npm run db:push      # Sincronizar banco de dados
npm run dev          # Iniciar servidor (porta 5000)
```

Acesse: http://localhost:5000

## ⚙️ Configuração

### 1. Credenciais Pluggy

Configure via interface (Configurações) ou via Replit Secrets:

```bash
PLUGGY_CLIENT_ID=seu_client_id
PLUGGY_CLIENT_SECRET=seu_client_secret
```

Obtenha em: https://dashboard.pluggy.ai/

### 2. Banco de Dados

PostgreSQL precisa ser criado manualmente: Tools → Database → Create PostgreSQL Database. A variável `DATABASE_URL` é então adicionada aos Secrets automaticamente.

## 📊 Funcionalidades

- ✅ **Dashboard Pluggy**: Conecte bancos brasileiros via QR Code
- ✅ **Transações**: Visualize e analise transações bancárias
- ✅ **Faturas**: Cálculo automático de faturas de cartão
- ✅ **Anexos**: Upload e processamento de documentos/recibos
- ✅ **Projeções**: Análise financeira com previsões de 12 meses

## 🛠️ Stack Tecnológica

**Frontend:**
- React 18 + TypeScript + Vite
- Shadcn/ui + Tailwind CSS
- TanStack Query

**Backend:**
- Node.js + Express
- PostgreSQL + Drizzle ORM
- Pluggy.ai API

## 📁 Estrutura do Projeto

```
├── client/          # Frontend React
│   └── src/
│       ├── components/
│       ├── pages/
│       └── hooks/
├── server/          # Backend Express
│   ├── index.ts
│   ├── routes.ts
│   └── billing-service.ts
├── shared/          # Schema compartilhado
│   └── db-schema.ts
└── docs/            # Documentação detalhada
```

## 🔧 Comandos

```bash
npm run dev          # Desenvolvimento
npm run build        # Build produção
npm run start        # Executar produção
npm run db:push      # Sincronizar schema
```

## 📚 Documentação

Documentação completa em: [`docs/`](./docs/)

- [Guia de Setup](./docs/SETUP_REPLIT.md)
- [Exportação/Importação](./docs/GUIA_EXPORTACAO_IMPORTACAO.md)
- [Arquitetura](./docs/replit.md)
- [Referência Rápida](./docs/REFERENCIA_RAPIDA.md)

## 🚢 Deploy

Deployment já configurado (Autoscale):
- Build: `npm run build`
- Run: `npm run start`

Clique em **Deploy/Publish** no Replit.

## 📄 Licença

MIT
