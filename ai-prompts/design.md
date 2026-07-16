# AI Prompts — Design

Prompt history for architecture and design decisions.

---

## Prompt 1: Infer Structure from Plan

**Context:** No assessment guidelines file was in the repo initially; Cursor inferred structure from `implementation-plan.md`.

**AI Response Summary:**
Proposed monorepo layout with `backend/`, `frontend/`, `database/` at root. Designed Mongoose schemas matching assessment entity specs.

**Accepted:** Three-entity model (User, Ticket, Comment) with ObjectId references.

**Changed:** Used `backend/models/` instead of root `src/` — functionally equivalent.

**Rejected:** N/A

---

## Prompt 2: State Machine Design

**Context:** Phase 3 required strict status transition enforcement.

**AI Response Summary:**
Designed a dedicated `ticketStateMachine.js` utility with `validateStatusTransition()` that throws on invalid transitions. Frontend mirrors rules in `stateMachine.js` to disable invalid dropdown options.

**Accepted:** Backend-as-source-of-truth pattern with frontend UX safeguards.

**Changed:** None.

**Rejected:** Storing allowed transitions in the database (over-engineering for Core scope).

---

## Prompt 3: API Contract Design

**Context:** Phase 6 documentation task.

**AI Response Summary:**
Generated `api-contract.md` with full endpoint reference, request/response shapes, state machine table, and error response format.

**Accepted:** Consistent `{ error: "message" }` error shape across all endpoints.

**Changed:** Added `GET /api/users` endpoint discovered during frontend design.

**Rejected:** N/A

---

## Prompt 4: UI Flow Design

**Context:** Phase 5 frontend and gap-fill documentation.

**AI Response Summary:**
Designed simple state-based navigation (Dashboard ↔ TicketDetail) without react-router. Debounced search, color-coded badges, sticky error banner.

**Accepted:** Component structure: Dashboard, TicketList, CreateTicketModal, TicketDetail, ErrorNotification.

**Changed:** None.

**Rejected:** Adding react-router for URL-based navigation (not required, added complexity).
