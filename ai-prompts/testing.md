# AI Prompts — Testing

Prompt history for test setup and execution.

---

## Prompt 1: Phase 4 — Integration Tests

**Prompt:**
> Please proceed with phase 4

**AI Response Summary:**
Set up Jest + Supertest. Extracted Express app to `backend/src/app.js` for testability. Wrote 4 state machine integration tests. Created `export-test-results.js` to write `test-results.md`.

**Accepted:** Test file, Jest config, export script.

**Changed:** Enhanced export script to parse Jest JSON for structured summary (after initial export was too noisy).

**Rejected:** Mocking MongoDB (assessment requires real persistence; integration tests use live connection).

---

## Prompt 2: Test Verification

**Context:** Cursor ran `npm test` after implementation.

**Result:** 4/4 tests passing:
- Open → In Progress (200)
- Open → Closed (400)
- In Progress → Resolved (200)
- Resolved → Open (400)

**Accepted:** All test cases as specified in assessment.

**Changed:** Added `beforeEach` reset to Open status for test isolation.

**Rejected:** Adding unit tests for state machine utility (Stretch tier, not Core).

---

## Prompt 3: Gap Analysis Test Refresh

**Context:** Re-running tests during submission gap-fill.

**Prompt (implicit):** Verify tests still pass after documentation changes.

**Result:** 4/4 passing, `test-results.md` refreshed via `npm run test:export`.

**Accepted:** Current test results.

**Changed:** None.

**Rejected:** N/A
