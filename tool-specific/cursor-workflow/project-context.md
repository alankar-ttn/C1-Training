# Project Context

Persistent context provided to Cursor for the Support Ticket Management System assessment.

---

## Project Identity

| Field | Value |
|-------|-------|
| **Name** | Support Ticket Management System |
| **Type** | AI Capability Exercise — Full-Stack Mini Project (Core) |
| **Stack** | Node.js, Express, React (Vite), MongoDB Atlas, Mongoose |
| **Primary AI Tool** | Cursor |
| **Branch** | `cursor/phase1-env-setup` → merged to `main` |

---

## Business Context

A small internal application for managing support tickets. Users create, update, comment on, search, and progress tickets through a defined lifecycle. The signature judgment piece is a **strict ticket status state machine** enforced on the backend.

---

## Core Entities

- **User** — id, name, email, role (Admin, Agent, Customer). Seeded only.
- **Ticket** — id, title, description, priority, status, assignedTo, createdBy, timestamps.
- **Comment** — id, ticketId, message, createdBy, createdAt.

---

## State Machine Rules

| From | Allowed To |
|------|------------|
| Open | In Progress, Cancelled |
| In Progress | Resolved, Cancelled |
| Resolved | Closed |
| Closed | _(terminal)_ |
| Cancelled | _(terminal)_ |

Invalid transitions → `400 Bad Request` from backend.

---

## Repository Layout

```
C1-Training/
├── backend/           # Express API
│   ├── config/        # Database connection
│   ├── controllers/   # Business logic
│   ├── models/        # Mongoose schemas
│   ├── routes/        # HTTP routes
│   ├── middleware/    # Error handling
│   ├── utils/         # State machine, async handler
│   ├── tests/         # Integration tests
│   └── scripts/       # Seed runner, test export
├── frontend/          # React (Vite)
│   └── src/
│       ├── components/
│       ├── utils/     # Frontend state machine mirror
│       └── api.js     # API client
├── database/          # Seed data script
├── ai-prompts/        # Prompt history by activity
└── tool-specific/     # Cursor workflow artifacts
```

---

## Environment

- `MONGODB_URI` — MongoDB Atlas connection string (in `.env`, never committed)
- `PORT` — Backend port (default 5000)
- Frontend dev server proxies `/api` to backend

---

## Development Approach

1. Follow `implementation-plan.md` phase by phase.
2. Verify each phase before proceeding (build, test, API calls).
3. Keep changes minimal and focused.
4. Document bugs and fixes as they occur.
5. No secrets in source control.

---

## Out of Scope (Core)

- Authentication / JWT / protected routes
- User CRUD UI
- Pagination, sorting, priority/assignee filters
- Swagger/OpenAPI, Docker, CI
- Unit tests (integration tests are mandatory)
