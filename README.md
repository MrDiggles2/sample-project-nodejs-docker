# Todo App

A full-stack todo application with a TypeScript API, PostgreSQL database, and React frontend. Run everything locally with Docker Compose.

## Features

- **Todos** with title, description, and color-coded status (todo, in progress, done)
- REST API with CRUD operations
- Clean, responsive UI with Tailwind CSS

## Quick Start

```bash
docker compose up --build
```

Then open:

- **Frontend:** http://localhost:5173
- **API:** http://localhost:3001
- **PostgreSQL:** localhost:5432 (user: todo, password: todo, database: todos)

## Project Structure

```
├── docker-compose.yml    # Postgres, API, Frontend services
├── api/                  # Express + TypeScript + Prisma
├── frontend/             # React + Vite + Tailwind
└── README.md
```

## API Endpoints

| Method | Path       | Description        |
| ------ | ---------- | ------------------ |
| GET    | /todos     | List all todos     |
| POST   | /todos     | Create todo        |
| PATCH  | /todos/:id | Update todo        |
| DELETE | /todos/:id | Delete todo        |

## Development (without Docker)

**API:**

```bash
cd api
npm install
cp .env.example .env  # Set DATABASE_URL to your Postgres
npx prisma migrate dev
npm run dev
```

**Frontend:**

```bash
cd frontend
npm install
VITE_API_URL=http://localhost:3001 npm run dev
```
