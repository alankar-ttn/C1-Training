# AI Prompts — Debugging

Prompt history for debugging sessions.

---

## Issue 1: Invalid MongoDB URI

**Symptom:** `querySrv ENOTFOUND _mongodb._tcp.1234`

**Prompt:**
> I have added the MONGODB_URI in the .env you can test the connection and proceed with phase 2.

**AI Diagnosis:** Placeholder cluster hostname in URI, not a real Atlas address.

**AI Suggestion:** Replace with full connection string from Atlas → Connect → Drivers.

**Accepted:** Explanation to user; continued implementation while waiting for URI fix.

**Validated:** User fixed URI; subsequent connection test passed.

---

## Issue 2: Seed Skipped with Empty Tickets

**Symptom:** "Database already seeded. Skipping." but 0 tickets.

**AI Diagnosis:** Seed checked `User.countDocuments() > 0`; shared DB had users from another project.

**Fix Applied:** Changed condition to `Ticket.countDocuments()`.

**Accepted:** Refactored seed logic.

**Validated:** `GET /api/tickets` returned seeded tickets after fix.

---

## Issue 3: Duplicate Key on User Creation

**Symptom:** `E11000 duplicate key error ... index: uid_1 dup key: { uid: null }`

**AI Diagnosis:** Foreign schema with unique `uid` index on shared database.

**Fix Applied:** Resolve users by email first; graceful catch on create; fallback to existing users.

**Accepted:** Resilient seed script.

**Validated:** Seeding succeeded on shared Atlas cluster.

---

## Issue 4: Module Resolution for Seed Script

**Symptom:** `Cannot find module 'mongoose'` when running seed from `database/`.

**AI Diagnosis:** `node_modules` lives in `backend/`, not project root.

**Fix Applied:** Split into `database/seed-data.js` (logic) + `backend/scripts/run-seed.js` (runner).

**Accepted:** Two-file pattern.

**Validated:** `npm run seed` works from backend directory.

---

## Issue 5: Stale Backend Process

**Symptom:** `Cannot GET /api/users` after route was added.

**AI Diagnosis:** Old process still listening on port 5000.

**Fix Applied:** `lsof -i :5000`, kill process, restart server.

**Accepted:** Operational fix.

**Validated:** `GET /api/users` returned user list.

---

## Issue 6: Noisy Test Export

**Symptom:** `test-results.md` lacked clear pass/fail summary.

**Fix Applied:** Parse Jest `--json` output for structured markdown.

**Accepted:** Enhanced export script.

**Validated:** `test-results.md` shows 4/4 PASSED with per-test lines.
