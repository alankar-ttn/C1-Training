# Test Strategy

## Test Scope

The mandatory Core test tier focuses on the **ticket status state machine** — the signature judgment piece of this project. Integration tests prove that valid transitions succeed and invalid transitions are rejected through real HTTP requests against a live MongoDB connection.

Out of scope for Core (Stretch tier):
- Unit tests for individual utility functions in isolation
- Frontend component tests
- Edge-case failure tests (malformed JSON, concurrent updates)
- Pagination, sorting, or priority/assignee filter tests

## Unit Tests

**Status:** Not implemented (Stretch tier).

The state machine logic in `backend/utils/ticketStateMachine.js` is simple enough that integration tests provide sufficient Core coverage. A Stretch addition would test `validateStatusTransition()` in isolation with all valid/invalid pairs.

## Component Tests

**Status:** Not implemented (Stretch tier).

Frontend state machine mirroring in `frontend/src/utils/stateMachine.js` could be tested with Vitest/React Testing Library in a future iteration.

## API / Integration Tests

**Framework:** Jest + Supertest  
**File:** `backend/tests/ticketStateMachine.test.js`  
**Run:** `cd backend && npm test`

### Setup

1. Connect to MongoDB via `connectDatabase()` (uses `.env` `MONGODB_URI`).
2. Find an existing user (requires seeded data).
3. Create a dedicated test ticket with status `Open`.
4. Reset ticket to `Open` before each test (`beforeEach`).
5. Delete test ticket and disconnect after all tests (`afterAll`).

### Test Cases

| # | Test | Transition | Expected |
|---|------|------------|----------|
| 1 | Valid transition | Open → In Progress | `200 OK`, status updated |
| 2 | Invalid transition | Open → Closed | `400 Bad Request`, error message |
| 3 | Valid transition | In Progress → Resolved | `200 OK`, status updated |
| 4 | Invalid transition | Resolved → Open | `400 Bad Request`, error message |

### Why Integration Over Unit

- Tests the full request path: route → controller → state machine → database → response.
- Catches wiring issues (e.g. state machine not called in controller).
- Uses the same MongoDB driver and Mongoose models as production.

## Edge Case Tests

**Status:** Partially covered by integration tests; not exhaustive.

| Edge Case | Covered? | Notes |
|-----------|----------|-------|
| Open → Closed (invalid) | Yes | Test #2 |
| Resolved → Open (invalid) | Yes | Test #4 |
| Closed → any (terminal) | No | Would be Stretch |
| Cancelled → any (terminal) | No | Would be Stretch |
| Missing ticket ID | No | Manual verification |
| Concurrent status updates | No | Stretch |

## Test Results Export

**Command:** `cd backend && npm run test:export`  
**Output:** `test-results.md` (project root)

The export script runs Jest with `--json`, parses the report, and writes a structured markdown summary with per-test pass/fail status and execution log.

**Current status:** 4/4 tests passing (see `test-results.md`).

## Tests Not Covered (and why)

| Area | Reason |
|------|--------|
| Frontend UI interactions | Core mandates backend integration tests; UI verified manually |
| CRUD endpoint validation | Covered implicitly by manual API testing during development |
| Comment creation | Functional requirement verified manually; not part of mandatory test tier |
| Search/filter query params | Functional requirement verified manually |
| Authentication/authorization | Out of Core scope |
| Performance/load testing | Out of assessment scope |
