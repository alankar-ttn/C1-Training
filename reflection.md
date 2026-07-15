# Reflection

## What went well

- **Plan-driven execution:** Following `implementation-plan.md` phase-by-phase kept scope clear and progress measurable. Each phase built cleanly on the previous one.
- **State machine as core:** Implementing the ticket status state machine on the backend first, then mirroring it on the frontend, created a solid defense-in-depth pattern. Integration tests proved the backend enforcement works correctly.
- **Cursor accelerated scaffolding:** Repository structure, Mongoose schemas, Express routes, React components, and test setup were generated quickly while following existing conventions.
- **Iterative debugging:** When real-world issues appeared (shared database schema conflicts, stale server processes), Cursor diagnosed from terminal output and applied minimal, targeted fixes.

## Challenges encountered

- **Shared MongoDB database:** The Atlas cluster contained users from another project with a different schema (`uid` unique index). This required adapting the seed script rather than assuming a clean database.
- **No authentication:** Without auth, `createdBy` is passed in request bodies. This is acceptable for the assessment scope but would need JWT/session auth in production.
- **Placeholder URI:** Initial connection failure due to an incomplete Atlas URI highlighted the importance of verifying environment configuration early.

## What I would do differently

- Use a **dedicated database** (e.g. `support-tickets` in the connection string) to avoid schema collisions with other projects on the same cluster.
- Add **react-router** for proper URL-based navigation between dashboard and ticket detail.
- Introduce **authentication middleware** so `createdBy` is derived from the session rather than the request body.
- Add **unit tests** for the state machine utility in isolation, in addition to integration tests.

## Cursor's impact

Cursor served as an effective pair-programming partner across the full lifecycle:

| Area | Impact |
|------|--------|
| Scaffolding | Generated project structure, configs, and boilerplate in minutes |
| Business logic | Implemented state machine, validation, and CRUD with correct patterns |
| Testing | Set up Jest/Supertest, wrote integration tests, created export pipeline |
| Frontend | Built responsive UI with state machine safeguards and error handling |
| Debugging | Diagnosed connection, seeding, and module resolution issues from logs |
| Documentation | Compiled API contract, design notes, and lifecycle artifacts from context |

The combination of a clear implementation plan and Cursor's code generation produced a working full-stack application with test evidence and complete documentation in a single session.

## Key learnings

1. Backend validation is non-negotiable — frontend safeguards improve UX but cannot replace server-side enforcement.
2. Environment variable hygiene (`.env` gitignored, `.env.example` with placeholders) is essential for cloud-connected applications.
3. Integration tests against a real database catch issues that unit tests alone would miss.
4. Seed scripts should be idempotent and resilient to pre-existing data in shared development databases.
