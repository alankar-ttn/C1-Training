# Support Ticket Management System

A full-stack support ticket management application built with Node.js/Express, React, and MongoDB Atlas.

## Project Structure

```
├── backend/          # Express API server
├── frontend/         # React client application
├── database/         # Database seed scripts
├── .env.example      # Environment variable template
└── implementation-plan.md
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

| Document | Description |
|----------|-------------|
| [`implementation-plan.md`](implementation-plan.md) | Master development checklist (all phases complete) |
| [`api-contract.md`](api-contract.md) | REST API endpoint reference |
| [`design-notes.md`](design-notes.md) | Architecture and design decisions |
| [`tool-workflow.md`](tool-workflow.md) | Cursor-assisted development workflow |
| [`debugging-notes.md`](debugging-notes.md) | Bugs encountered and resolutions |
| [`test-results.md`](test-results.md) | Integration test execution results |
| [`reflection.md`](reflection.md) | Project reflection and learnings |
| [`pr-description.md`](pr-description.md) | Pull request summary and test plan |

## Security

**No secrets are committed to source control.**

| File | Purpose |
|------|---------|
| `.env` | Local environment variables (gitignored) |
| `.env.example` | Template with placeholder values only |

The MongoDB Atlas connection string (`MONGODB_URI`) and any credentials must be set in your local `.env` file. The `.gitignore` explicitly excludes `.env`, `.env.local`, and `.env.*.local` files. Only `.env.example` — which contains `<username>`, `<password>`, and `<cluster>` placeholders — is tracked in the repository.
