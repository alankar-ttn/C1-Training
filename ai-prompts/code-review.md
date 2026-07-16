# AI Prompts — Code Review

Prompt history for code review activities.

---

## Review 1: Post-Phase 5 Self-Review

**Context:** After completing frontend, verified Core acceptance criteria.

**Prompt (implicit via plan):**
> Phase 6 — documentation and wrap-up including review evidence.

**AI Review Findings:**
- State machine enforced on backend ✓
- Frontend mirrors rules ✓
- Error notification for backend failures ✓
- No secrets in repo ✓
- Integration tests pass ✓
- Missing: some lifecycle artifacts from assessment doc

**Accepted:** Findings documented in `code-review-notes.md`.

**Changed:** Added README Security section.

**Rejected:** Adding authentication (out of Core scope).

---

## Review 2: Assessment Gap Analysis

**Prompt:**
> Check and complete or create the missing things that are said in this document are required but haven't been done yet.

**AI Review Findings:**
Missing artifacts:
- `candidate-info.md`, `requirements-analysis.md`, `acceptance-criteria.md`
- `data-model.md`, `ui-flow.md`, `test-strategy.md`
- `database/setup-notes.md`
- `code-review-notes.md`, `review-fixes.md`, `final-ai-usage-summary.md`
- `ai-prompts/` directory
- `tool-specific/cursor-workflow/` directory

**Accepted:** Create all missing files from project context.

**Changed:** Used actual implementation details, not generic placeholders (except candidate personal info).

**Rejected:** Restructuring `backend/` → `src/` (working structure, assessment says "as closely as possible").

---

## Review 3: Secrets Audit

**Context:** Assessment requires no hardcoded secrets.

**Check performed:**
- `.env` in `.gitignore` ✓
- `.env.example` has placeholders only ✓
- `git status` shows `.env` untracked ✓
- No connection strings in source files ✓

**Accepted:** Documented in README Security section and `acceptance-criteria.md`.

**Rejected:** N/A
