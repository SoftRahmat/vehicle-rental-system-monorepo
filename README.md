# Vehicle Rental System – Monorepo
### **(Work In Progress — Actively Under Development)**

This repository contains the monorepo for the Vehicle Rental System, built using:

- **Turborepo**
- **pnpm workspaces**
- **Next.js (App Router)**
- **TypeScript (strict mode)**
- **Tailwind CSS + daisyUI**
- **React Query**
- **Shared UI, API client, and type packages**

The goal of this project is to provide a modern, scalable setup for building both the **Client App** and **Admin Dashboard**, sharing code and types across all workspaces.

---
git commit -m "feat: sign up and signin init"
## 📁 Project Structure

```
├─ apps/
│ ├─ client/ → Public-facing customer application (Next.js)
│ └─ admin/ → Admin dashboard for vehicle & booking management
│
├─ packages/
│ ├─ ui/ → Shared UI components (Tailwind + daisyUI)
│ ├─ api/ → Shared API client + React Query hooks
│ └─ types/ → Shared TypeScript types from API Reference
│
├─ turbo.json
├─ pnpm-workspace.yaml
├─ tsconfig.base.json
└─ package.json

```

---

## 🛠 Tech Stack

### Frontend
- Next.js 13+ (App Router)
- TypeScript (strict)
- Tailwind CSS
- daisyUI
- React Query
- Zustand (optional UI state)

### Tooling
- Turborepo
- pnpm workspaces
- ESLint + Prettier
- Jest + React Testing Library (WIP)
- Playwright E2E (WIP)

---

## ⚙️ Setup

### Requirements
- **Node.js 18+**
- **pnpm 7+**

### Install dependencies

```
pnpm install

```

### 🤝 Contributing

This repository is actively being developed.
Contribution guidelines will be added in later stages.