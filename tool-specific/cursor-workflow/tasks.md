# Tasks

Task breakdown derived from `implementation-plan.md` and executed with Cursor.

---

## Phase 1: Environment & Project Initialization

- [x] Initialize repository structure (`backend/`, `frontend/`, `database/`)
- [x] Set up Node.js/Express backend
- [x] Set up React frontend (Vite)
- [x] Configure MongoDB Atlas connectivity with mongoose
- [x] Create `.env.example` with `MONGODB_URI` and `PORT`
- [x] Handle connection errors gracefully

## Phase 2: Data Models & Database Seeding

- [x] Create User schema (name, email, role)
- [x] Create Ticket schema (title, description, priority, status, assignedTo, createdBy)
- [x] Create Comment schema (ticketId, message, createdBy)
- [x] Create seed script with 3 users, sample tickets, and comments
- [x] Auto-seed on backend startup

## Phase 3: Backend API & State Machine

- [x] Implement ticket status state machine utility
- [x] Enforce valid transitions; reject invalid with 400
- [x] POST /api/tickets — create with validation
- [x] GET /api/tickets — list with keyword search and status filter
- [x] GET /api/tickets/:id — detail with comments
- [x] PATCH /api/tickets/:id — update with state machine checks
- [x] POST /api/tickets/:id/comments — add comment
- [x] Global error handler middleware

## Phase 4: Integration Testing

- [x] Set up Jest + Supertest
- [x] Extract Express app for testability
- [x] Write state machine integration tests (4 cases)
- [x] Export test results to test-results.md

## Phase 5: Frontend UI

- [x] Dashboard with ticket list
- [x] Keyword search bar and status filter
- [x] Create ticket modal
- [x] Ticket detail view with inline editing
- [x] Comments timeline and add comment form
- [x] Frontend state machine safeguards (disabled options)
- [x] Error notification banner for backend failures
- [x] GET /api/users endpoint and Vite proxy

## Phase 6: Documentation & Wrap-up

- [x] api-contract.md, design-notes.md, tool-workflow.md
- [x] debugging-notes.md with significant bugs
- [x] reflection.md and pr-description.md
- [x] Verify no secrets committed

## Phase 7: Submission Gap-Fill (Assessment Compliance)

- [x] candidate-info.md
- [x] requirements-analysis.md, acceptance-criteria.md
- [x] data-model.md, ui-flow.md, test-strategy.md
- [x] database/setup-notes.md
- [x] code-review-notes.md, review-fixes.md
- [x] final-ai-usage-summary.md
- [x] ai-prompts/ (planning, design, implementation, testing, debugging, code-review, documentation)
- [x] tool-specific/cursor-workflow/ (this folder)

---

## Status

**All Core tasks complete.** Stretch tier items (auth, unit tests, Swagger, Docker) not implemented.
