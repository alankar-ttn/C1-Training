# Requirement Analysis

## Selected Project Option

**Support Ticket Management System — Core (Mandatory)**

A small internal application for managing support tickets through a defined lifecycle. Users create, list, search, update, comment on, and progress tickets via an enforced status state machine.

## My Understanding (in your own words)

The exercise is not only about building a working app — it is about demonstrating thoughtful AI-assisted engineering across the full lifecycle. The mandatory Core is a vehicle for showing requirement analysis, planning, implementation, testing, debugging, documentation, and reflection.

For this project specifically, the hardest and most important piece is the **ticket status state machine**: only specific transitions are allowed, invalid ones must be rejected by the backend with clear errors, and the frontend must handle those errors gracefully. Everything else (CRUD, search, comments, persistence) supports that judgment-focused workflow.

Authentication is optional and out of Core scope. Users are seeded in the database; the UI selects creators/assignees from existing users.

## Functional Requirements

| ID | Requirement | Implementation |
|----|-------------|----------------|
| FR-1 | Create a ticket (title, description, priority, assignee, creator) | `POST /api/tickets`, Create Ticket modal |
| FR-2 | List all tickets from the database | `GET /api/tickets`, Dashboard ticket list |
| FR-3 | View ticket details including comments | `GET /api/tickets/:id`, Ticket Detail view |
| FR-4 | Update ticket fields (title, description, priority, assignee) | `PATCH /api/tickets/:id`, inline edit form |
| FR-5 | Change status only through valid state machine transitions | `backend/utils/ticketStateMachine.js`, status dropdown safeguards |
| FR-6 | Add comments to a ticket | `POST /api/tickets/:id/comments`, comments timeline |
| FR-7 | Keyword search on tickets | `GET /api/tickets?keyword=`, debounced search bar |
| FR-8 | Filter tickets by status | `GET /api/tickets?status=`, status filter dropdown |
| FR-9 | Persist all data across restarts | MongoDB Atlas via Mongoose |
| FR-10 | Seed users and sample data | `database/seed-data.js`, auto-seed on startup |

## Non-Functional Requirements

| ID | Requirement | Approach |
|----|-------------|----------|
| NFR-1 | Backend input validation | Mongoose schema validation + controller checks |
| NFR-2 | Meaningful UI error states | `ErrorNotification` banner for API failures |
| NFR-3 | No secrets in source control | `.env` gitignored, `.env.example` with placeholders |
| NFR-4 | Runnable from README instructions | Documented setup for backend, frontend, and tests |
| NFR-5 | State machine integration tests | Jest + Supertest, results in `test-results.md` |

## Assumptions

1. **No authentication** — `createdBy` and comment author are selected from a dropdown of seeded users.
2. **Single-tenant internal tool** — no multi-organization or role-based UI restrictions in Core.
3. **MongoDB Atlas** — cloud database is acceptable per assessment guidelines; no SQL migrations required.
4. **Monorepo layout** — `backend/`, `frontend/`, and `database/` at project root instead of a single `src/` folder (functionally equivalent).
5. **Tests in `backend/tests/`** — integration tests live with the backend rather than a root-level `tests/` directory.

## Clarifications (questions for a product owner)

1. Should cancelled tickets be reopenable, or is `Cancelled` a terminal state? _(Implemented as terminal per spec.)_
2. Who can change ticket status — any user or only Agents/Admins? _(Core: any user with UI access.)_
3. Should comments be editable or deletable? _(Not in Core scope — append-only.)_
4. Is pagination required for the ticket list? _(Stretch feature — not implemented in Core.)_

## Edge Cases

| Edge Case | Handling |
|-----------|----------|
| Invalid status transition (e.g. Open → Closed) | Backend returns `400` with descriptive error; frontend shows banner |
| Missing required fields on create/update | Backend returns `400`; form validation prevents empty submit |
| Referenced user ID does not exist | Backend returns `404` |
| Invalid MongoDB ObjectId in URL | Backend returns `400` |
| Empty search results | UI shows empty state in ticket list |
| Shared database with foreign schema | Seed script falls back to existing users (see `debugging-notes.md`) |
| User bypasses frontend status dropdown | Backend still enforces state machine |
| Ticket with no assignee | `assignedTo` is nullable; UI shows "Unassigned" |
