# Review Fixes

Changes applied after AI-assisted and manual code review.

---

## Fix 1: Test Results Export Missing Summary

**Review finding:** `test-results.md` contained console noise but lacked a clear per-test pass/fail summary.

**Fix:** Enhanced `backend/scripts/export-test-results.js` to run Jest with `--json` output, parse the report, and generate structured markdown with test summary and execution log.

**Files changed:** `backend/scripts/export-test-results.js`, `test-results.md`

---

## Fix 2: Express App Not Testable

**Review finding:** The Express server and app were coupled in `index.js`, making Supertest imports start a listening server.

**Fix:** Extracted the Express app into `backend/src/app.js`; `index.js` only handles server startup and database connection.

**Files changed:** `backend/src/app.js`, `backend/src/index.js`

---

## Fix 3: Missing Users Endpoint for Frontend

**Review finding:** Frontend create/edit forms need a list of users for creator, assignee, and comment author dropdowns, but no API endpoint existed.

**Fix:** Added `GET /api/users` route returning all users.

**Files changed:** `backend/routes/users.js`, `backend/src/app.js`

---

## Fix 4: Stale Server Process

**Review finding:** After adding the users route, `GET /api/users` returned 404 because an old backend process was still running on port 5000.

**Fix:** Identified and killed stale process via `lsof -i :5000`, restarted server.

**Files changed:** None (operational fix)

---

## Fix 5: Seed Script Not Idempotent for Shared Databases

**Review finding:** Seed script checked `User.countDocuments()` and skipped entirely when users existed from another project, leaving tickets empty.

**Fix:** Changed seed condition to `Ticket.countDocuments()`; added user resolution by email with fallback to existing users.

**Files changed:** `database/seed-data.js`

---

## Fix 6: README Security Documentation

**Review finding:** Assessment requires clear evidence that no secrets are committed, but README lacked an explicit security section.

**Fix:** Added Security section to `README.md` documenting `.env` gitignore policy and `.env.example` placeholders.

**Files changed:** `README.md`

---

## Fix 7: Missing Lifecycle Artifacts

**Review finding:** Core application was complete but several required submission artifacts from the assessment document were missing.

**Fix:** Created `candidate-info.md`, `requirements-analysis.md`, `acceptance-criteria.md`, `data-model.md`, `ui-flow.md`, `test-strategy.md`, `database/setup-notes.md`, `code-review-notes.md`, `review-fixes.md`, `final-ai-usage-summary.md`, `ai-prompts/`, and `tool-specific/cursor-workflow/`.

**Files changed:** Multiple documentation files (this fix).
