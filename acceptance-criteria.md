# Acceptance Criteria

## Core

- [x] A user can create a ticket via the UI (title, description, priority, creator, optional assignee).
- [x] A user can view all tickets loaded from the database on the dashboard.
- [x] A user can open a ticket detail view showing all core attributes.
- [x] A user can update ticket fields (title, description, priority, assignee) and save changes.
- [x] A user can add comments to a ticket; comments appear in a timeline.
- [x] Status changes only through valid transitions (`Open → In Progress`, `In Progress → Resolved`, `Resolved → Closed`, `Open/In Progress → Cancelled`).
- [x] Invalid status transitions are rejected by the backend with `400 Bad Request`.
- [x] Keyword search filters tickets by title and description.
- [x] Status filter dropdown filters tickets by exact status.
- [x] Data persists across application restarts (MongoDB Atlas).
- [x] Seeded users and sample tickets exist after first startup or manual seed.

## Validation

- [x] Required fields (`title`, `description`, `createdBy`) are validated on the backend.
- [x] Invalid enum values for `priority` and `status` are rejected.
- [x] Invalid user references return `404`.
- [x] Invalid MongoDB IDs return `400`.

## Error Handling

- [x] Backend returns `{ "error": "message" }` for all error responses.
- [x] Frontend displays backend validation errors in a prominent notification banner.
- [x] Frontend status dropdown disables options that violate state machine rules.
- [x] Database connection failures are logged and prevent silent startup.

## Testing

- [x] Integration tests prove valid transitions return `200 OK`.
- [x] Integration tests prove invalid transitions return `400 Bad Request`.
- [x] Test results exported to `test-results.md` (4/4 passing).
- [x] Tests run against a real MongoDB connection via Supertest.

## Documentation

- [x] `README.md` with setup instructions.
- [x] `api-contract.md` documenting all endpoints.
- [x] `design-notes.md` with architecture and state machine design.
- [x] `tool-workflow.md` describing AI-assisted workflow.
- [x] `implementation-plan.md` with completed task checklist.
- [x] `debugging-notes.md` with significant bugs and fixes.
- [x] `reflection.md` and `pr-description.md` completed.
- [x] `requirements-analysis.md`, `acceptance-criteria.md`, `data-model.md`, `ui-flow.md`, `test-strategy.md`.
- [x] `ai-prompts/` prompt history grouped by activity.
- [x] `tool-specific/cursor-workflow/` Cursor-specific artifacts.
- [x] No hardcoded secrets or MongoDB connection strings in the repository.
