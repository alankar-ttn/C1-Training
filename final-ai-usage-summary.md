# Final AI Usage Summary

**Primary AI Tool:** Cursor  
**Project:** Support Ticket Management System (Core)  
**Repository:** https://github.com/alankar-ttn/C1-Training

---

## Overview

Cursor was used as an AI pair-programming partner across the entire software development lifecycle — from initial project scaffolding through documentation and submission preparation. Development followed a plan-driven approach using `implementation-plan.md` as the master checklist.

---

## Usage by Lifecycle Phase

| Phase | AI Role | Key Outputs |
|-------|---------|-------------|
| Requirement analysis | Interpreted assessment doc, broke down entities and state machine rules | `requirements-analysis.md`, `acceptance-criteria.md` |
| Planning | Phase-by-phase task execution from implementation plan | `implementation-plan.md`, `tool-specific/cursor-workflow/tasks.md` |
| Design | Architecture decisions, API contract, data model documentation | `design-notes.md`, `api-contract.md`, `data-model.md` |
| Implementation | Generated backend API, Mongoose models, React UI, seed scripts | `backend/`, `frontend/`, `database/` |
| Testing | Jest/Supertest setup, integration tests, results export | `backend/tests/`, `test-results.md` |
| Debugging | Diagnosed connection, seeding, and module resolution issues from terminal output | `debugging-notes.md` |
| Code review | Reviewed against acceptance criteria, identified gaps | `code-review-notes.md`, `review-fixes.md` |
| Documentation | Generated lifecycle artifacts and prompt history | All `*.md` files, `ai-prompts/` |

---

## What AI Helped With Most

1. **Rapid scaffolding** — Project structure, Express/React setup, Mongoose schemas, and API routes generated in minutes.
2. **State machine implementation** — Backend validation utility and frontend mirror with disabled dropdown options.
3. **Iterative debugging** — Diagnosed MongoDB connection failures, seed conflicts, and stale server processes from error logs.
4. **Test infrastructure** — Jest + Supertest setup with JSON export to markdown.
5. **Documentation compilation** — Lifecycle artifacts generated from development context.

---

## What AI Got Wrong (and how I corrected it)

| AI Mistake | My Correction |
|------------|---------------|
| Seed script skipped when users existed but tickets didn't | Changed seed condition to check tickets collection |
| Seed failed on shared DB with `uid` unique index | Added fallback to existing users |
| Test export lacked structured summary | Enhanced export script to parse Jest JSON |
| Assumed clean database on first connection | Documented shared-database edge case in debugging notes |

---

## How I Validated AI Output

- Ran `npm test` after every backend change (4/4 passing).
- Verified API endpoints with running server and manual requests.
- Built frontend (`npm run build`) to catch compile errors.
- Confirmed `.env` is gitignored and no secrets in `git diff`.
- Cross-checked implementation against assessment acceptance criteria.

---

## Information I Avoided Sharing

- MongoDB Atlas credentials and connection strings (kept in local `.env` only).
- GitHub authentication tokens during device login flow.
- No production secrets, API keys, or personal data beyond example seed emails.

---

## Reusable Workflow for Future Projects

1. Start with a structured implementation plan as persistent Cursor context.
2. Execute phase-by-phase with verification after each phase (build, test, curl).
3. Keep AI changes minimal and focused — reject unnecessary refactors.
4. Document bugs and AI-assisted fixes as they happen (`debugging-notes.md`).
5. Export test results to markdown for submission evidence.
6. Complete lifecycle artifacts before submission, not as an afterthought.
7. Use `tool-specific/cursor-workflow/` for persistent project context and rules.

See also: [`tool-workflow.md`](tool-workflow.md), [`ai-prompts/`](ai-prompts/), [`tool-specific/cursor-workflow/`](tool-specific/cursor-workflow/).
