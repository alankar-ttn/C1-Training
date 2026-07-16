# Candidate Information

| Field | Value |
|-------|-------|
| **Name** | _Alankar Saxena_ |
| **Role** | _Senior Software Engineer_ |
| **Primary Technology Stack** | React, Node.js, Express, MongoDB |
| **Primary AI Tool Used** | Cursor |
| **Project Option Selected** | Support Ticket Management System (Core) |
| **Assessment Start Date** | _14/7/2026_ |
| **Submission Date** | _16/7/2026_ |

## Project Summary

A full-stack Support Ticket Management System that lets internal users create, search, filter, update, and comment on support tickets. The core business rule is a strict ticket status state machine enforced on the backend and mirrored in the frontend UI.

**Stack:** Node.js/Express API, React (Vite) frontend, MongoDB Atlas persistence.

**Repository:** https://github.com/alankar-ttn/C1-Training

## Tools Used

| Tool | Purpose |
|------|---------|
| Cursor | AI-assisted development across planning, implementation, testing, debugging, and documentation |
| MongoDB Atlas | Cloud database |
| Jest + Supertest | State machine integration tests |
| Git / GitHub | Version control and submission |

## Setup Summary

1. Copy `.env.example` to `.env` and set `MONGODB_URI` and `PORT`.
2. `cd backend && npm install && npm run dev` — starts API and auto-seeds on first run.
3. `cd frontend && npm install && npm run dev` — starts React UI (proxies `/api` to backend).
4. `cd backend && npm test` — runs state machine integration tests.

See [`README.md`](README.md) and [`database/setup-notes.md`](database/setup-notes.md) for full instructions.
