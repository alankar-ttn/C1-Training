# Support Ticket Management System

A full-stack support ticket management application built with Node.js/Express, React, and MongoDB Atlas.

## Project Structure

```
├── backend/                    # Express API server
├── frontend/                   # React client application
├── database/                   # Seed scripts and setup notes
├── ai-prompts/                 # AI prompt history by activity
├── tool-specific/
│   └── cursor-workflow/        # Cursor-specific project context and spec
├── .env.example                # Environment variable template
└── *.md                        # Lifecycle documentation artifacts
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas cluster

### Setup

1. Copy `.env.example` to `.env` and fill in your MongoDB Atlas connection string.
2. Install and start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

   The server auto-seeds the database on first startup if collections are empty. You can also seed manually:

   ```bash
   cd backend
   npm run seed
   ```

   Run integration tests:

   ```bash
   cd backend
   npm test
   npm run test:export
   ```

3. Install and start the frontend (separate terminal):

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

   The Vite dev server proxies `/api` requests to the backend on port 5000.

## Documentation

### Setup & Candidate

| Document | Description |
|----------|-------------|
| [`candidate-info.md`](candidate-info.md) | Candidate information and setup summary |
| [`database/setup-notes.md`](database/setup-notes.md) | MongoDB Atlas setup and seeding guide |

### Requirements & Planning

| Document | Description |
|----------|-------------|
| [`requirements-analysis.md`](requirements-analysis.md) | Requirement breakdown and edge cases |
| [`acceptance-criteria.md`](acceptance-criteria.md) | Core acceptance checklist |
| [`implementation-plan.md`](implementation-plan.md) | Master development checklist (all phases complete) |

### Design & API

| Document | Description |
|----------|-------------|
| [`design-notes.md`](design-notes.md) | Architecture and design decisions |
| [`data-model.md`](data-model.md) | Entity schemas and relationships |
| [`api-contract.md`](api-contract.md) | REST API endpoint reference |
| [`ui-flow.md`](ui-flow.md) | Frontend user flows and navigation |

### Testing & Debugging

| Document | Description |
|----------|-------------|
| [`test-strategy.md`](test-strategy.md) | Test scope and coverage decisions |
| [`test-results.md`](test-results.md) | Integration test execution results |
| [`debugging-notes.md`](debugging-notes.md) | Bugs encountered and resolutions |

### AI Workflow & Review

| Document | Description |
|----------|-------------|
| [`tool-workflow.md`](tool-workflow.md) | Cursor-assisted development workflow |
| [`final-ai-usage-summary.md`](final-ai-usage-summary.md) | AI usage across the lifecycle |
| [`ai-prompts/`](ai-prompts/) | Prompt history grouped by activity |
| [`tool-specific/cursor-workflow/`](tool-specific/cursor-workflow/) | Cursor project context, spec, and tasks |
| [`code-review-notes.md`](code-review-notes.md) | AI-assisted code review findings |
| [`review-fixes.md`](review-fixes.md) | Changes made after review |

### Submission

| Document | Description |
|----------|-------------|
| [`reflection.md`](reflection.md) | Project reflection and learnings |
| [`pr-description.md`](pr-description.md) | Pull request summary and test plan |

## Security

**No secrets are committed to source control.**

| File | Purpose |
|------|---------|
| `.env` | Local environment variables (gitignored) |
| `.env.example` | Template with placeholder values only |

The MongoDB Atlas connection string (`MONGODB_URI`) and any credentials must be set in your local `.env` file. The `.gitignore` explicitly excludes `.env`, `.env.local`, and `.env.*.local` files. Only `.env.example` — which contains `<username>`, `<password>`, and `<cluster>` placeholders — is tracked in the repository.
