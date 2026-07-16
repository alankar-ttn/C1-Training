# Spec

Functional specification for the Support Ticket Management System Core.

---

## 1. Purpose

Build a full-stack support ticket application that demonstrates AI-assisted engineering across the lifecycle. The application must persist data in MongoDB, validate input on the backend, and enforce a strict ticket status state machine.

---

## 2. Features

### 2.1 Create Ticket
- User provides title, description, priority, creator, and optional assignee.
- Backend validates required fields and user references.
- New ticket defaults to status `Open`.

### 2.2 List Tickets
- Display all tickets from the database.
- Support keyword search (title + description).
- Support status filter dropdown.

### 2.3 View Ticket Detail
- Show title, description, status, priority, assignee, creator, timestamps.
- Show comments timeline.
- Allow inline editing of fields.

### 2.4 Update Ticket
- PATCH endpoint updates title, description, priority, status, assignee.
- Status changes validated by state machine.
- Invalid transitions return 400 with descriptive error.

### 2.5 Add Comment
- User provides message and author (from seeded users).
- Comment appended to ticket's comment list.

### 2.6 Status State Machine
- Backend is authoritative source of truth.
- Frontend disables invalid status options in dropdown.
- Frontend shows error banner if backend rejects a transition.

---

## 3. API Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/api/health` | Health check |
| GET | `/api/users` | List users for dropdowns |
| POST | `/api/tickets` | Create ticket |
| GET | `/api/tickets` | List tickets (search/filter) |
| GET | `/api/tickets/:id` | Ticket detail + comments |
| PATCH | `/api/tickets/:id` | Update ticket |
| POST | `/api/tickets/:id/comments` | Add comment |

---

## 4. Data Persistence

- MongoDB Atlas cloud database.
- Mongoose schemas for User, Ticket, Comment.
- Seed script populates 3 users, 3 tickets, 2 comments on first run.
- Data survives application restart.

---

## 5. Testing Requirements

- Integration tests for state machine (Jest + Supertest).
- Valid transition → 200 OK.
- Invalid transition → 400 Bad Request.
- Results exported to `test-results.md`.

---

## 6. Documentation Requirements

- README with setup instructions.
- API contract, design notes, data model, UI flow.
- Requirement analysis, acceptance criteria, test strategy.
- AI prompt history, tool workflow, reflection, PR description.
- No secrets committed to repository.

---

## 7. Non-Functional Requirements

- Backend input validation on all write endpoints.
- Consistent error response format: `{ "error": "message" }`.
- Responsive frontend UI.
- Graceful database connection error handling.
