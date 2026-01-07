# XDR Backend (TypeScript)

Quick scaffold demonstrating route/controller/service/repository pattern.

Install and run in the `backend` folder:

```bash
npm install
npm run dev
```

API endpoints:
- `GET /api/items` - list
- `GET /api/items/:id` - get by id
- `POST /api/items` - create { name }

Database / migrations

1. Create a Postgres database and set `DATABASE_URL` in a `.env` file (see `.env.example`).
2. Run migrations:

```bash
npm run migrate
```

Prisma

This project now uses Prisma. After setting `DATABASE_URL` in `.env` run:

```bash
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

The Prisma schema is at `prisma/schema.prisma` and the generated client is available via `src/prisma/client.ts`.
