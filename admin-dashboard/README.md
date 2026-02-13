<div align="center">

# 🏢 Admin Dashboard — Enterprise Edition

**Sistema de Administração Empresarial completo com Angular 18, Node.js, Express, Prisma e PostgreSQL.**

![Angular](https://img.shields.io/badge/Angular-18-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Alpine-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)

</div>

---

## ✨ Screenshots

<div align="center">

| Dashboard | Produtos | Usuários |
|:---------:|:--------:|:--------:|
| Hero card com stats, ações rápidas e timeline de atividades | Tabela com busca, modal glassmorphism e empty states | Avatares, badges de role e filtros por chip |

</div>

---

## 🏗️ Arquitetura

```
admin-dashboard/
├── backend/                # API REST (Node.js + Express + Prisma)
│   ├── prisma/
│   │   └── schema.prisma   # Modelos: Product, User
│   ├── src/
│   │   ├── controllers/    # Lógica de negócios
│   │   ├── routes/         # Definição de rotas
│   │   ├── schemas/        # Validação com Zod
│   │   ├── middlewares/    # Error handler
│   │   ├── lib/            # Prisma client
│   │   └── server.ts       # Entry point Express
│   ├── Dockerfile
│   └── package.json
├── frontend/               # SPA (Angular 18 Standalone)
│   ├── src/
│   │   ├── app/
│   │   │   ├── pages/      # Dashboard, Products, Users
│   │   │   ├── services/   # ProductService, ToastService
│   │   │   ├── interceptors/  # Error interceptor HTTP
│   │   │   ├── app.component.ts
│   │   │   ├── app.config.ts
│   │   │   └── app.routes.ts
│   │   ├── styles.scss     # Design system global
│   │   └── index.html
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml      # Orquestração (DB + API + Frontend)
├── .env                    # Variáveis de ambiente (Docker)
└── README.md
```

---

## 🚀 Tech Stack

### Backend
| Tecnologia | Função |
|------------|--------|
| **Express** | Framework HTTP |
| **Prisma** | ORM type-safe com migrations |
| **Zod** | Validação de schemas |
| **PostgreSQL** | Banco de dados relacional |
| **TypeScript** | Tipagem estática |

### Frontend
| Tecnologia | Função |
|------------|--------|
| **Angular 18** | Framework SPA (standalone components) |
| **Material Symbols** | Iconografia premium |
| **Outlet / Inter** | Tipografia moderna |
| **ngx-toastr** | Notificações toast |
| **SCSS** | Design system com custom properties |

### Infraestrutura
| Tecnologia | Função |
|------------|--------|
| **Docker Compose** | Orquestração multi-container |
| **Nginx** | Reverse proxy / serve SPA |

---

## 📋 Pré-requisitos

- **Node.js** ≥ 18
- **PostgreSQL** ≥ 14 (ou Docker)
- **Docker** + **Docker Compose** (para deploy containerizado)

---

## ⚡ Quick Start (Desenvolvimento Local)

### 1. Clone e configure

```bash
git clone <repo-url>
cd admin-dashboard
```

### 2. Backend

```bash
cd backend

# Instale dependências
npm install

# Configure o banco (edite .env se necessário)
# DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:5432/admindashboarddb?schema=public"

# Gere o Prisma Client e sincronize o schema
npx prisma generate
npx prisma db push

# Inicie em modo desenvolvimento
npm run dev
```

> O servidor inicia em `http://localhost:3000`

### 3. Frontend

```bash
cd frontend

# Instale dependências
npm install

# Inicie o dev server com proxy para a API
npm start
```

> O app abre em `http://localhost:4200`

---

## 🐳 Deploy com Docker

```bash
# Na raiz do projeto
docker compose up --build -d
```

| Serviço | Container | Porta |
|---------|-----------|-------|
| PostgreSQL | `admin_db` | `5432` |
| API | `admin_api` | `3000` |
| Frontend | `admin_frontend` | `80` |

> Acesse o dashboard em `http://localhost`

### Variáveis de Ambiente (`.env`)

```env
# Banco de Dados
POSTGRES_USER=SuperUser
POSTGRES_PASSWORD=admin123
POSTGRES_DB=admindashboardDB

# Prisma (dentro do Docker, "db" é o hostname do serviço)
DATABASE_URL="postgresql://SuperUser:admin123@db:5432/admindashboardDB?schema=public"

# API
PORT=3000
NODE_ENV=production
```

---

## 📡 API Endpoints

### Products

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/products` | Listar todos os produtos |
| `GET` | `/api/products/:id` | Buscar produto por ID |
| `POST` | `/api/products` | Criar novo produto |
| `PUT` | `/api/products/:id` | Atualizar produto |
| `DELETE` | `/api/products/:id` | Remover produto |

### Users

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/users` | Listar todos os usuários |
| `GET` | `/api/users/:id` | Buscar usuário por ID |
| `POST` | `/api/users` | Criar novo usuário |
| `PUT` | `/api/users/:id` | Atualizar usuário |
| `DELETE` | `/api/users/:id` | Remover usuário |

### Health Check

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/api/health` | Status da API |

### Formato de Resposta

```json
{
  "success": true,
  "data": { ... },
  "message": "Operação realizada com sucesso"
}
```

---

## 🗃️ Modelos do Banco

### Product

| Campo | Tipo | Detalhes |
|-------|------|----------|
| `id` | `Int` | PK, auto-increment |
| `name` | `String(100)` | Obrigatório |
| `description` | `Text` | Opcional |
| `price` | `Decimal(10,2)` | Obrigatório |
| `category` | `String(50)` | Obrigatório |
| `stock` | `Int` | Default: 0 |
| `active` | `Boolean` | Default: true |
| `createdAt` | `DateTime` | Auto |
| `updatedAt` | `DateTime` | Auto |

### User

| Campo | Tipo | Detalhes |
|-------|------|----------|
| `id` | `Int` | PK, auto-increment |
| `name` | `String(100)` | Obrigatório |
| `email` | `String(150)` | Unique |
| `password` | `String(255)` | Obrigatório |
| `role` | `String(20)` | Default: "user" |
| `active` | `Boolean` | Default: true |
| `createdAt` | `DateTime` | Auto |
| `updatedAt` | `DateTime` | Auto |

---

## 🎨 Design System

O frontend utiliza um design system customizado com:

- **Glassmorphism** — Sidebar e modais com efeito de vidro fosco
- **Gradient System** — Paleta de gradientes coesos (primary, accent, success)
- **Material Symbols** — Ícones vetoriais do Google (variáveis de peso/fill)
- **Micro-animações** — `fadeInUp`, `slideInRight`, `scaleIn`, `shimmer`
- **Custom Properties** — 50+ design tokens CSS para consistência total
- **Responsive** — Layout adaptável para desktop, tablet e mobile

---

## 📜 Scripts Disponíveis

### Backend

| Script | Comando | Descrição |
|--------|---------|-----------|
| `dev` | `npm run dev` | Dev server com hot-reload |
| `build` | `npm run build` | Compila TypeScript → `dist/` |
| `start` | `npm start` | Produção (requer build) |
| `prisma:generate` | `npm run prisma:generate` | Gera Prisma Client |
| `prisma:push` | `npm run prisma:push` | Sincroniza schema com DB |

### Frontend

| Script | Comando | Descrição |
|--------|---------|-----------|
| `start` | `npm start` | Dev server Angular (porta 4200) |
| `build` | `npm run build` | Build de produção |
| `watch` | `npm run watch` | Build com watch mode |

---

## 📝 Licença

Este projeto é de uso privado.
