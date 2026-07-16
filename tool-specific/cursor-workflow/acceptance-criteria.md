# Acceptance Criteria

Cursor-specific acceptance criteria for the Support Ticket Management System Core.

---

## Application

- [x] User can create a ticket via the UI
- [x] User can view all tickets from the database
- [x] User can open ticket detail view
- [x] User can update ticket fields and reassign
- [x] User can add comments
- [x] Status changes only through valid transitions
- [x] Invalid transitions rejected by backend (400)
- [x] Keyword search works
- [x] Status filter works
- [x] Data persists after restart

## Backend

- [x] Input validation on all write endpoints
- [x] State machine in `backend/utils/ticketStateMachine.js`
- [x] Consistent `{ error: "message" }` responses
- [x] Mongoose schemas match assessment entity spec
- [x] Seed data script with idempotent logic

## Frontend

- [x] Dashboard with list, search, filter, create modal
- [x] Ticket detail with edit form and comments
- [x] Status dropdown disables invalid transitions
- [x] Error banner for backend validation failures

## Testing

- [x] Integration tests: valid transition → 200
- [x] Integration tests: invalid transition → 400
- [x] test-results.md with 4/4 passing

## Cursor Workflow Evidence

- [x] `tool-workflow.md` — how Cursor was used
- [x] `ai-prompts/` — prompt history by activity
- [x] `tool-specific/cursor-workflow/` — persistent context, spec, tasks
- [x] `debugging-notes.md` — AI-assisted bug fixes
- [x] `reflection.md` — honest assessment of AI impact
- [x] Iteration beyond first output (seed fixes, test export, users endpoint)
- [x] Traceability from spec → implementation → tests

## Security

- [x] `.env` gitignored
- [x] `.env.example` with placeholders only
- [x] No connection strings in committed files

## Submission Artifacts

- [x] All required markdown files per assessment document
- [x] README with setup instructions
- [x] candidate-info.md (personal fields for user to complete)
