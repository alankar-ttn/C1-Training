# Debugging Notes

Significant bugs encountered during development and how Cursor assisted in resolving them.

---

## 1. Invalid MongoDB Atlas URI (Connection Failure)

**Symptom:** Backend exited with `querySrv ENOTFOUND _mongodb._tcp.1234` on startup.

**Root Cause:** The `MONGODB_URI` in `.env` contained a placeholder cluster hostname (`1234`) instead of a real Atlas cluster address.

**Cursor's Role:** Cursor ran a connection test immediately after the user added the URI, identified the DNS resolution failure from the error message, and explained that the cluster hostname needed to be replaced with the actual value from MongoDB Atlas → Connect → Drivers. The user corrected the URI and subsequent connection tests passed.

---

## 2. Seed Script Skipped Despite Empty Tickets Collection

**Symptom:** `npm run seed` reported "Database already seeded. Skipping." but `GET /api/tickets` returned an empty array.

**Root Cause:** The original seed logic checked `User.countDocuments() > 0` and skipped all seeding. The Atlas database already had users from a different project, but no tickets existed.

**Cursor's Role:** Cursor queried the database to confirm 4 users and 0 tickets, then refactored `database/seed-data.js` to check `Ticket.countDocuments()` instead and only seed tickets/comments when the tickets collection is empty.

---

## 3. Duplicate Key Error on User Creation (`uid` Index)

**Symptom:** Seeding failed with `E11000 duplicate key error collection: test.users index: uid_1 dup key: { uid: null }`.

**Root Cause:** The shared MongoDB database had a pre-existing `users` collection with a unique index on a `uid` field from another application. Creating new users without that field caused null-value collisions.

**Cursor's Role:** Cursor diagnosed the error from the MongoDB output, recognized the schema conflict, and updated the seed script to:
1. Try finding seed users by email first
2. Attempt creation only if not found (with graceful catch)
3. Fall back to existing database users when seed user creation fails

---

## 4. Seed Script Module Resolution

**Symptom:** Running `database/seed-data.js` directly failed to resolve `mongoose` because it lived in `backend/node_modules/`, not at the project root.

**Cursor's Role:** Cursor split the seed into two files:
- `database/seed-data.js` — pure seed logic (requires models from `backend/`)
- `backend/scripts/run-seed.js` — CLI runner executed from the backend directory where `node_modules` is available

---

## 5. Stale Backend Process After Adding `/api/users` Route

**Symptom:** `GET /api/users` returned `Cannot GET /api/users` even after the route was added to `app.js`.

**Root Cause:** An older backend process was still listening on port 5000 without the new route.

**Cursor's Role:** Cursor identified the stale process via `lsof -i :5000`, killed it, restarted the server, and verified the endpoint returned user data.

---

## 6. Jest Test Results Export Missing Summary

**Symptom:** `test-results.md` contained console noise from dotenv/mongoose but lacked a clear per-test pass/fail summary.

**Cursor's Role:** Cursor enhanced `backend/scripts/export-test-results.js` to run Jest with `--json` output, parse the report, and generate a structured markdown file with a test summary section and execution log.
