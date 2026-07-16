# Cursor Rules and Instructions

Persistent rules and instructions used during Cursor-assisted development of this project.

---

## Workspace Rules (from `.cursor/rules` and team standards)

### Code Style
- Follow existing conventions for naming, folder structure, formatting, and error handling.
- Do not introduce new patterns or frameworks unless explicitly requested.

### Branch Safety
- Work on a separate branch (`cursor/phase1-env-setup`).
- Never push directly to main or release branches without explicit request.

### Quality
- Summarize what changed, why, and which files were modified.
- Add or update tests when behavior changes.
- State clearly if tests were not run.

### Security
- No hardcoded credentials, eval, unsafe deserialization, or permissive CORS.
- Never log or paste secrets.
- `.env` must remain gitignored.

### Engineering Discipline
- Minimize scope — smallest correct diff.
- No new dependencies unless necessary.
- Prefer well-maintained libraries with pinned versions.

---

## Cursor Interaction Patterns Used

### 1. Plan-Driven Development
`implementation-plan.md` served as the master checklist. Each user message advanced one phase:
> "Please proceed with phase N"

Cursor read the plan, executed tasks sequentially, and checked off completed items.

### 2. Context Setting
Key files referenced in prompts:
- `@implementation-plan.md` — phase tasks
- `@JS - AI_Assesment_Project.docx` — full assessment requirements
- Terminal output — for debugging connection and seed issues

### 3. Verification After Each Phase
- Phase 1: Backend starts, connection test
- Phase 2: Seed script runs
- Phase 3: curl API endpoint tests
- Phase 4: `npm test` (4/4)
- Phase 5: `npm run build` (frontend)
- Phase 6: Documentation completeness check

### 4. Iterative Correction
When AI output was wrong (seed skipping, module resolution, stale server), Cursor was given terminal error output and applied targeted fixes rather than rewriting from scratch.

### 5. Rejection of Over-Engineering
Explicitly rejected AI suggestions for:
- JWT authentication (out of Core scope)
- react-router (not required)
- Swagger/OpenAPI (Stretch tier)
- Docker setup (Stretch tier)
- Restructuring to exact assessment folder layout

---

## Instructions for Future Sessions

If resuming work on this project in Cursor:

1. Read `tool-specific/cursor-workflow/project-context.md` for project overview.
2. Read `implementation-plan.md` for current phase status.
3. Check `acceptance-criteria.md` (root and cursor-workflow) for remaining gaps.
4. Run `cd backend && npm test` before and after changes.
5. Never commit `.env` or connection strings.
6. Update relevant lifecycle docs when making changes.

---

## Persistent Context Files

| File | Purpose |
|------|---------|
| `implementation-plan.md` | Master task checklist |
| `tool-specific/cursor-workflow/spec.md` | Functional specification |
| `tool-specific/cursor-workflow/tasks.md` | Detailed task breakdown |
| `api-contract.md` | API reference |
| `design-notes.md` | Architecture decisions |
| `data-model.md` | Entity schemas |

These files should be `@`-referenced in Cursor prompts to maintain context across sessions.
