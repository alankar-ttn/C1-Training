# Code Review Notes

## AI-Assisted Review Summary

After completing Phases 1–5, I used Cursor to perform a structured review of the codebase against the assessment requirements and common full-stack quality concerns. The review covered backend validation, state machine enforcement, frontend error handling, secrets hygiene, and test coverage.

Cursor was prompted to check:
1. Whether all Core acceptance criteria were met.
2. Whether the state machine was enforced only on the backend (not just the frontend).
3. Whether any secrets or connection strings were committed.
4. Whether error responses followed a consistent shape.

## My Review Observations

### Strengths

| Area | Observation |
|------|-------------|
| State machine | Single source of truth in `backend/utils/ticketStateMachine.js`; frontend mirrors for UX only |
| Error handling | Consistent `{ error: "message" }` shape via `errorHandler` middleware |
| API layer | Clean separation: routes → controllers → models → utils |
| Seeding | Idempotent and resilient to shared-database schema conflicts |
| Tests | Integration tests exercise real HTTP + MongoDB path |
| Security | `.env` gitignored; only `.env.example` with placeholders committed |

### Areas for Improvement

| Area | Observation | Severity |
|------|-------------|----------|
| No authentication | `createdBy` passed in request body — acceptable for Core, not for production | Low (known limitation) |
| No react-router | Navigation is state-based; no shareable URLs for ticket detail | Low |
| Limited test coverage | Only state machine integration tests; no CRUD or comment tests | Medium (Stretch tier) |
| No input sanitization | XSS risk if ticket content is rendered without escaping (React escapes by default) | Low |
| Shared DB fallback | Seed script may use non-canonical users on foreign schemas | Low (dev convenience) |

## Changes Made After Review

| Change | File(s) | Reason |
|--------|---------|--------|
| Added Security section to README | `README.md` | Explicitly document no-secrets policy per assessment |
| Enhanced test export script | `backend/scripts/export-test-results.js` | Structured pass/fail summary in `test-results.md` |
| Extracted Express app for testing | `backend/src/app.js` | Enable Supertest without starting a server |
| Added `GET /api/users` endpoint | `backend/routes/users.js` | Frontend dropdowns need user list |
| Frontend error banner | `frontend/src/components/ErrorNotification.jsx` | Surface backend validation failures prominently |

## Suggestions Rejected (and why)

| Suggestion | Reason for Rejection |
|------------|---------------------|
| Add JWT authentication | Out of Core scope; would expand surface area beyond assessment time budget |
| Add react-router-dom | Not required by spec; state-based navigation is sufficient for Core demo |
| Add Swagger/OpenAPI docs | Stretch tier feature; `api-contract.md` covers Core documentation needs |
| Add Docker Compose setup | Stretch tier; README setup instructions are sufficient for assessment |
| Refactor to monolithic `src/` folder | Would break working structure without adding value; assessment allows close approximation |
