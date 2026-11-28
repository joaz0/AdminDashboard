<div align="center">

<!-- Banner estilo terminal -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:161b22,100:00ff41&height=180&section=header&text=Admin%20Dashboard&fontSize=40&fontColor=00ff41&fontAlignY=38&desc=Angular%2018%20%7C%20Node.js%20%2B%20Express%20%7C%20Prisma%20%7C%20PostgreSQL&descAlignY=62&descColor=c9d1d9" width="100%" />

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=18&pause=1000&color=00FF41&center=true&vCenter=true&width=680&lines=Sistema+de+Administra%C3%A7%C3%A3o+Empresarial+Full-Stack;SPA+Angular+18+Standalone+%2B+Design+System+7-1;API+REST+Node.js%2FExpress+%2B+Prisma+ORM+%2B+Docker+Compose)](https://git.io/typing-svg)

<br/>

<!-- Stack Badges (Tema Terminal) -->
![Angular](https://img.shields.io/badge/Angular-18-0D1117?style=flat-square&logo=angular&logoColor=00FF41)
![Node.js](https://img.shields.io/badge/Node.js-Express-0D1117?style=flat-square&logo=nodedotjs&logoColor=00FF41)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-0D1117?style=flat-square&logo=typescript&logoColor=00FF41)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Alpine-0D1117?style=flat-square&logo=postgresql&logoColor=00FF41)
![Prisma](https://img.shields.io/badge/Prisma-ORM-0D1117?style=flat-square&logo=prisma&logoColor=00FF41)
![Docker](https://img.shields.io/badge/Docker-Compose-0D1117?style=flat-square&logo=docker&logoColor=00FF41)
![Nginx](https://img.shields.io/badge/Nginx-Proxy-0D1117?style=flat-square&logo=nginx&logoColor=00FF41)

</div>

---

### `> cat ./indice.md`

- [Visão Geral & Módulos](#-visão-geral--módulos)
- [Arquitetura do Projeto](#️-arquitetura-do-projeto)
- [Tech Stack](#-tech-stack)
- [Pré-requisitos](#-pré-requisitos)
- [Quick Start (Desenvolvimento Local)](#-quick-start-desenvolvimento-local)
- [Deploy com Docker](#-deploy-com-docker)
- [API Endpoints](#-api-endpoints)
- [Modelos do Banco (Prisma)](#-modelos-do-banco-prisma)
- [Design System](#-design-system)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Licença & Autor](#-licença--autor)

---

### `> ls ./modulos_interface`

#### ✨ Visão Geral & Módulos

Sistema completo de administração empresarial construído com **Angular 18** no frontend e **Node.js + Express + Prisma + PostgreSQL** no backend, totalmente containerizado.

| Módulo | Recursos Implementados |
| :--- | :--- |
| **📊 Dashboard** | Hero card com métricas consolidadas, ações rápidas e timeline de atividades recentes |
| **📦 Produtos** | Tabela interativa com busca em tempo real, modal glassmorphism e empty states |
| **👥 Usuários** | Gestão de contas com avatares, badges de role (`user`/`admin`) e filtros por chip |

---

### `> tree -L 4`

#### 🏗️ Arquitetura do Projeto

```text
admin-dashboard/
├── backend/                   # API REST (Node.js + Express + Prisma)
│   ├── prisma/
│   │   └── schema.prisma      # Modelos: Product, User
│   ├── src/
│   │   ├── controllers/       # Lógica de negócios
│   │   ├── routes/            # Definição de rotas
│   │   ├── schemas/           # Validação com Zod
│   │   ├── middlewares/       # Error handler centralizado
│   │   ├── lib/               # Prisma client singleton
│   │   └── server.ts          # Entry point Express
│   ├── .dockerignore
│   ├── Dockerfile
│   └── package.json
├── frontend/                  # SPA (Angular 18 Standalone)
│   ├── src/
│   │   ├── app/
│   │   │   ├── pages/         # Dashboard, Products, Users
│   │   │   ├── services/      # ProductService, ToastService
│   │   │   ├── interceptors/  # Error interceptor HTTP
│   │   │   ├── app.component.ts
│   │   │   ├── app.config.ts
│   │   │   └── app.routes.ts
│   │   ├── scss/              # Design system (arquitetura 7-1)
│   │   ├── favicon.svg
│   │   └── index.html
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml         # Orquestração (DB + API + Frontend)
├── .env.example               # Template de variáveis de ambiente
├── package.json               # Scripts raiz (concurrently, docker, etc.)
└── README.md
```

---

### `> cat ./tech_stack.table`

#### 🚀 Tech Stack

<table>
  <tr>
    <td valign="top" width="34%">
      <h4>⚙️ Backend</h4>
      <ul>
        <li><strong>Express:</strong> Framework HTTP REST</li>
        <li><strong>Prisma:</strong> ORM type-safe & migrations</li>
        <li><strong>Zod:</strong> Validação de schemas</li>
        <li><strong>bcrypt:</strong> Hash seguro de senhas</li>
        <li><strong>PostgreSQL:</strong> Banco relacional</li>
        <li><strong>TypeScript:</strong> Tipagem estática</li>
      </ul>
    </td>
    <td valign="top" width="33%">
      <h4>🎨 Frontend</h4>
      <ul>
        <li><strong>Angular 18:</strong> Standalone components</li>
        <li><strong>SCSS (7-1):</strong> Custom properties</li>
        <li><strong>Material Symbols:</strong> Iconografia</li>
        <li><strong>Outlet / Inter:</strong> Tipografia</li>
        <li><strong>ngx-toastr:</strong> Notificações toast</li>
      </ul>
    </td>
    <td valign="top" width="33%">
      <h4>🐳 Infraestrutura</h4>
      <ul>
        <li><strong>Docker Compose:</strong> Multi-container</li>
        <li><strong>Nginx:</strong> Reverse proxy & SPA server</li>
        <li><strong>PostgreSQL Alpine:</strong> Imagem leve</li>
      </ul>
    </td>
  </tr>
</table>

---

### `> ./check_prereqs.sh`

#### 📋 Pré-requisitos

```text
[✔] Node.js >= 18
[✔] PostgreSQL >= 14 (local ou via container)
[✔] Docker & Docker Compose (para deploy containerizado)
```

---

### `> ./quick_start.sh`

#### ⚡ Quick Start (Desenvolvimento Local)

##### 1. Clone e instale todas as dependências
```bash
git clone https://github.com/joaz0/AdminDashboard.git
cd AdminDashboard

# Instala dependências do root, backend e frontend de uma vez
npm run install:all
```

##### 2. Configure o Backend
```bash
cd backend

# Copie o template de ambiente e configure suas credenciais do PostgreSQL
cp .env.example .env

# Gere o Prisma Client e sincronize o schema com o banco
npm run prisma:generate
npm run prisma:push

# Inicie a API em modo desenvolvimento (http://localhost:3000)
npm run dev
```

##### 3. Inicie o Frontend
```bash
cd frontend

# Inicia o dev server Angular com proxy para a API (http://localhost:4200)
npm start
```

> 💡 **Atalho Full-Stack:** Na raiz do projeto, execute `npm run dev` para subir **backend e frontend simultaneamente** via `concurrently`.

---

### `> docker compose up --build -d`

#### 🐳 Deploy com Docker

```bash
# Na raiz do projeto
docker compose up --build -d
```

| Serviço | Container | Porta | Acesso |
| :--- | :--- | :---: | :--- |
| **Frontend (Nginx)** | `admin_frontend` | `80` | `http://localhost` |
| **API (Node/Express)** | `admin_api` | `3000` | `http://localhost:3000/api` |
| **Database (PostgreSQL)** | `admin_db` | `5432` | Interna (`db:5432`) |

##### Variáveis de Ambiente (`.env`)
Copie `.env.example` para `.env` na raiz do projeto antes de subir os containers:

```env
# Banco de Dados
POSTGRES_USER=your_db_user
POSTGRES_PASSWORD=your_secure_password
POSTGRES_DB=your_db_name

# Prisma (dentro do Docker, "db" é o hostname do serviço)
DATABASE_URL="postgresql://your_db_user:your_secure_password@db:5432/your_db_name?schema=public"

# API
PORT=3000
NODE_ENV=production
```

---

### `> curl -i /api/endpoints`

#### 📡 API Endpoints

##### 📦 Products (`/api/products`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/products` | Listar todos os produtos |
| `GET` | `/api/products/:id` | Buscar produto por ID |
| `POST` | `/api/products` | Criar novo produto |
| `PUT` | `/api/products/:id` | Atualizar produto |
| `DELETE` | `/api/products/:id` | Remover produto |

##### 👥 Users (`/api/users`)

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/users` | Listar todos os usuários |
| `GET` | `/api/users/:id` | Buscar usuário por ID |
| `POST` | `/api/users` | Criar novo usuário |
| `PUT` | `/api/users/:id` | Atualizar usuário |
| `DELETE` | `/api/users/:id` | Remover usuário |

##### 🩺 Health Check

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Status da API |

```json
// Formato padrão de resposta JSON
{
  "success": true,
  "data": { ... },
  "message": "Operação realizada com sucesso"
}
```

---

### `> cat ./prisma/schema.prisma`

#### 🗃️ Modelos do Banco (Prisma)

<table>
  <tr>
    <td valign="top" width="50%">
      <h4>📦 Product</h4>
      <table>
        <tr><th>Campo</th><th>Tipo</th><th>Detalhes</th></tr>
        <tr><td><code>id</code></td><td><code>Int</code></td><td>PK, auto-increment</td></tr>
        <tr><td><code>name</code></td><td><code>String(100)</code></td><td>Obrigatório</td></tr>
        <tr><td><code>description</code></td><td><code>Text</code></td><td>Opcional</td></tr>
        <tr><td><code>price</code></td><td><code>Decimal(10,2)</code></td><td>Obrigatório</td></tr>
        <tr><td><code>category</code></td><td><code>String(50)</code></td><td>Obrigatório</td></tr>
        <tr><td><code>stock</code></td><td><code>Int</code></td><td>Default: <code>0</code></td></tr>
        <tr><td><code>active</code></td><td><code>Boolean</code></td><td>Default: <code>true</code></td></tr>
        <tr><td><code>createdAt</code></td><td><code>DateTime</code></td><td>Auto</td></tr>
        <tr><td><code>updatedAt</code></td><td><code>DateTime</code></td><td>Auto</td></tr>
      </table>
    </td>
    <td valign="top" width="50%">
      <h4>👤 User</h4>
      <table>
        <tr><th>Campo</th><th>Tipo</th><th>Detalhes</th></tr>
        <tr><td><code>id</code></td><td><code>Int</code></td><td>PK, auto-increment</td></tr>
        <tr><td><code>name</code></td><td><code>String(100)</code></td><td>Obrigatório</td></tr>
        <tr><td><code>email</code></td><td><code>String(150)</code></td><td>Unique</td></tr>
        <tr><td><code>password</code></td><td><code>String(255)</code></td><td>Obrigatório (bcrypt)</td></tr>
        <tr><td><code>role</code></td><td><code>String(20)</code></td><td>Default: <code>"user"</code></td></tr>
        <tr><td><code>active</code></td><td><code>Boolean</code></td><td>Default: <code>true</code></td></tr>
        <tr><td><code>createdAt</code></td><td><code>DateTime</code></td><td>Auto</td></tr>
        <tr><td><code>updatedAt</code></td><td><code>DateTime</code></td><td>Auto</td></tr>
      </table>
    </td>
  </tr>
</table>

---

### `> cat ./frontend/src/scss/design_system.md`

#### 🎨 Design System

```text
[✔] Glassmorphism     → Sidebar e modais com efeito de vidro fosco
[✔] Gradient System   → Paleta de gradientes coesos (primary, accent, success)
[✔] Material Symbols  → Ícones vetoriais do Google com variáveis de peso/fill
[✔] Micro-animações   → fadeInUp, slideInRight, scaleIn e shimmer
[✔] Custom Properties → 50+ design tokens CSS para consistência total
[✔] Responsive        → Layout adaptável para desktop, tablet e mobile
```

---

### `> npm run --list`

#### 📜 Scripts Disponíveis

| Escopo | Script | Comando | Descrição |
| :--- | :--- | :--- | :--- |
| **Raiz** | `dev` | `npm run dev` | Inicia backend e frontend juntos (`concurrently`) |
| **Raiz** | `dev:backend` | `npm run dev:backend` | Apenas backend em modo dev |
| **Raiz** | `dev:frontend` | `npm run dev:frontend` | Apenas frontend em modo dev |
| **Raiz** | `build` | `npm run build` | Build completo (backend + frontend) |
| **Raiz** | `install:all` | `npm run install:all` | Instala dependências de todos os projetos |
| **Raiz** | `docker:build` | `npm run docker:build` | Build das imagens Docker |
| **Raiz** | `docker:up` | `npm run docker:up` | Sobe containers Docker |
| **Raiz** | `docker:down` | `npm run docker:down` | Para containers Docker |
| **Backend** | `prisma:generate` | `npm run prisma:generate` | Gera Prisma Client |
| **Backend** | `prisma:push` | `npm run prisma:push` | Sincroniza schema com DB |
| **Frontend** | `watch` | `npm run watch` | Build Angular em watch mode |

---

### `> whoami`

#### 📝 Licença & Autor

Este projeto é de uso privado, desenvolvido por **Joaz Rodrigues**.

<div align="center">

[![GitHub](https://img.shields.io/badge/GitHub-joaz0-0D1117?style=for-the-badge&logo=github&logoColor=00FF41)](https://github.com/joaz0)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Joaz%20Rodrigues-0D1117?style=for-the-badge&logo=linkedin&logoColor=00FF41)](https://linkedin.com/in/joaz-rodrigues)
[![Repo](https://img.shields.io/badge/Repo-AdminDashboard-0D1117?style=for-the-badge&logo=github&logoColor=00FF41)](https://github.com/joaz0/AdminDashboard)

<br/>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,50:161b22,100:00ff41&height=95&section=footer" width="100%" />

</div>