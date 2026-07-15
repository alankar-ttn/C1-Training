# Design Notes

## Architecture Overview

The Support Ticket Management System is a full-stack application with a clear separation of concerns:

```
┌─────────────┐     HTTP/JSON      ┌─────────────┐     Mongoose     ┌──────────────┐
│   React     │  ◄──────────────►  │   Express   │  ◄────────────►  │ MongoDB Atlas│
│  (Vite)     │    /api/*          │   Backend   │                  │   (Cloud)    │
└─────────────┘                    └─────────────┘                  └──────────────┘
```

- **Frontend:** React SPA served by Vite; proxies API calls to the backend in development.
- **Backend:** Express REST API with Mongoose ODM for data persistence.
- **Database:** MongoDB Atlas cloud cluster; connection configured via environment variables.

---

## Core Design Decision: Ticket Status State Machine

The signature business rule is a **strict ticket status state machine** enforced on the backend. This is the authoritative source of truth — the frontend mirrors the rules for UX but cannot override them.

### Transition Rules

```
Open ──────────► In Progress ──────► Resolved ──────► Closed
  │                    │
  └────► Cancelled ◄───┘
```

| Current Status | Allowed Next Statuses |
|----------------|----------------------|
| Open | In Progress, Cancelled |
| In Progress | Resolved, Cancelled |
| Resolved | Closed |
| Closed | _(terminal)_ |
| Cancelled | _(terminal)_ |

### Implementation

- **Backend:** `backend/utils/ticketStateMachine.js` — `validateStatusTransition()` throws a `400` error on invalid transitions. Called in `PATCH /api/tickets/:id`.
- **Frontend:** `frontend/src/utils/stateMachine.js` — mirrors the same rules to disable invalid options in the status dropdown.
- **Defense in depth:** If a user bypasses the UI (e.g. via browser devtools), the backend still rejects invalid transitions and the frontend displays the error in a prominent notification banner.

---

## Data Model Design

Three core entities with ObjectId references:

- **User** — `name`, `email`, `role` (Admin / Agent / Customer)
- **Ticket** — `title`, `description`, `priority`, `status`, `assignedTo` → User, `createdBy` → User
- **Comment** — `ticketId` → Ticket, `message`, `createdBy` → User

All models expose `id` (string) in JSON responses via Mongoose `toJSON` transforms, hiding internal `_id` and `__v` fields.

---

## API Layer Design

| Layer | Responsibility |
|-------|----------------|
| `routes/` | HTTP method + path mapping |
| `controllers/` | Request validation, business logic orchestration |
| `models/` | Mongoose schemas and data access |
| `utils/` | Shared logic (state machine, async handler) |
| `middleware/` | Centralized error handling |

Errors are thrown as `AppError` instances with HTTP status codes and caught by a global `errorHandler` middleware, returning `{ error: "message" }`.

---

## Frontend Design

### View Structure

- **Dashboard** — ticket list, search/filter toolbar, create ticket modal
- **Ticket Detail** — inline edit form, comments timeline, add comment form
- Simple state-based navigation (no router dependency) toggling between list and detail views

### UX Patterns

- **Debounced search** — 250ms delay on keyword input to reduce API calls
- **Status badges** — color-coded by status and priority for quick scanning
- **Error notification** — sticky red banner at top of page for backend validation failures
- **Responsive layout** — ticket list collapses to card-style rows on mobile

---

## Seeding Strategy

`database/seed-data.js` seeds tickets only when the tickets collection is empty. It attempts to create canonical seed users by email; if the database already contains users from another schema, it falls back to existing users. This prevents duplicate-key errors on shared development databases.

Auto-seed runs on backend startup after database connection.

---

## Security & Configuration

- **No secrets in source control.** MongoDB connection strings and credentials live exclusively in `.env` (gitignored).
- `.env.example` provides a template with placeholder values only.
- See `README.md` Security section for details.

---

## Testing Strategy

Integration tests (Jest + Supertest) target the state machine through real HTTP requests against a live MongoDB connection. Tests create a dedicated ticket, exercise transitions, and clean up after themselves. Results are exported to `test-results.md`.
