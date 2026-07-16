# AI Prompts — Implementation

Prompt history for code generation and implementation.

---

## Prompt 1: Phase 1 — Environment Setup

**Prompt:**
> Please read the implementation-plan.md plan and start working on the phase 1, task by task.

**AI Response Summary:**
Generated Express 5 backend with cors, dotenv, mongoose. Scaffolded React with Vite. Created `backend/config/database.js` with graceful error handling.

**Accepted:** Full Phase 1 deliverables.

**Changed:** Used `node --watch` for dev instead of nodemon (no extra dependency).

**Rejected:** N/A

---

## Prompt 2: Phase 2 — Schemas and Seeding

**Prompt:**
> I have fixed the URI, you can now seed the data and proceed with next phase.

**AI Response Summary:**
Created User, Ticket, Comment Mongoose schemas with enums, validation, and JSON transforms. Built `database/seed-data.js` with 3 users, 3 tickets, 2 comments.

**Accepted:** Schema definitions matching assessment spec.

**Changed:** Split seed into `database/seed-data.js` + `backend/scripts/run-seed.js` for module resolution.

**Rejected:** N/A

---

## Prompt 3: Phase 3 — API and State Machine

**AI Response Summary:**
Implemented `ticketStateMachine.js`, `ticketController.js` with full CRUD, routes, `errorHandler` middleware, `asyncHandler` wrapper. Verified with curl.

**Accepted:** All five required endpoints.

**Changed:** Updated seed to check tickets collection instead of users.

**Rejected:** N/A

---

## Prompt 4: Phase 5 — Frontend UI

**Prompt:**
> Yes, please proceed with phase 5

**AI Response Summary:**
Built React dashboard with search/filter, create modal, ticket detail with inline edit, comments timeline, state machine dropdown safeguards, and error notification banner. Added Vite proxy and `GET /api/users`.

**Accepted:** Full frontend Core features.

**Changed:** Debounced search at 250ms.

**Rejected:** Adding a CSS framework (kept custom CSS matching existing patterns).

---

## Prompt 5: Merge and Deploy

**Prompt:**
> merge all this code to the main branch  
> yes push it to the remote github...

**AI Response Summary:**
Committed all files, merged to main, created public GitHub repo, pushed. Verified `.env` not committed.

**Accepted:** Git workflow and remote setup.

**Changed:** Used device auth flow for GitHub CLI.

**Rejected:** N/A
