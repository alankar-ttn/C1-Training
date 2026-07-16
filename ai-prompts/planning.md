# AI Prompts — Planning

Prompt history for requirement analysis and project planning phases.

---

## Prompt 1: Start from Implementation Plan

**Prompt:**
> Please read the implementation-plan.md plan and start working on phase 1, task by task.

**AI Response Summary:**
Cursor read the implementation plan, explored the project structure, and began Phase 1 — initializing the repository with `backend/`, `frontend/`, `database/` folders, Express + React setup, and MongoDB connectivity.

**Accepted:** Repository structure, `.env.example`, database connection with error handling.

**Changed:** None — followed plan as written.

**Rejected:** N/A

---

## Prompt 2: Proceed After MongoDB URI Fix

**Prompt:**
> I have added the MONGODB_URI in the .env you can test the connection and proceed with phase 2.

**AI Response Summary:**
Cursor attempted connection test, identified DNS failure from placeholder URI, implemented Phase 2 schemas and seed script anyway, and explained the URI fix needed.

**Accepted:** Mongoose schemas for User, Ticket, Comment; seed script structure.

**Changed:** Deferred seed execution until URI was corrected.

**Rejected:** N/A

---

## Prompt 3: Continue After URI Correction

**Prompt:**
> I have fixed the URI, you can now seed the data and proceed with next phase.

**AI Response Summary:**
Connection and seed verified. Implemented Phase 3 — state machine, CRUD endpoints, error handling middleware.

**Accepted:** Full backend API implementation.

**Changed:** Updated seed script to handle existing users on shared database.

**Rejected:** N/A

---

## Prompt 4: Phase-by-Phase Progression

**Prompts (series):**
> Please proceed with phase 4  
> Yes, please proceed with phase 5  
> Now please proceed with phase 6

**AI Response Summary:**
Each phase executed task-by-task from the implementation plan with verification (tests, builds, API calls) before moving on.

**Accepted:** Integration tests, frontend UI, lifecycle documentation.

**Changed:** Extracted Express app for testability; added users endpoint for frontend dropdowns.

**Rejected:** N/A

---

## Prompt 5: Gap Analysis Against Assessment Document

**Prompt:**
> This is the doc which I was given, can you check and complete or create the missing things that are said in this document are required but haven't been done yet.

**AI Response Summary:**
Extracted requirements from the assessment docx, compared against existing repository, identified missing lifecycle artifacts, and created all required documentation files.

**Accepted:** Full set of missing markdown artifacts, ai-prompts/, tool-specific/cursor-workflow/.

**Changed:** Populated artifacts from actual project context rather than generic templates.

**Rejected:** Restructuring working code into assessment's exact `src/` folder layout (unnecessary churn).
