# Implementation Plan & Cursor Agent Directives
**Project:** Support Ticket Management System
**Database:** MongoDB Atlas (Cloud)
**Target Stack:** Node.js/Express (Backend) + React (Frontend)

---

## Overview & Objective
This document serves as the master checklist and prompt context for Cursor to build the Support Ticket Management System. The primary goal is delivering a rock-solid **Core application** while generating all necessary engineering lifecycle artifacts.

---

## Phase 1: Environment & Project Initialization
*Goal: Set up the repository structure and establish the database connection.*

- [x] **Task 1.1:** Initialize the repository structure exactly as specified in the assessment guidelines[cite: 1].
- [x] **Task 1.2:** Set up a Node.js/Express backend environment and a React frontend application.
- [x] **Task 1.3:** Configure MongoDB Atlas connectivity using `mongoose`. 
  - Create a `.env.example` file specifying `MONGODB_URI` and `PORT`.
  - Ensure the database connection handles errors gracefully and logs successful connection states.

---

## Phase 2: Data Models & Database Seeding
*Goal: Define the exact schemas and seed initial data for testing.*

- [x] **Task 2.1:** Create Mongoose schemas based on the core entities[cite: 1]:
  - **User Schema:** `id` (ObjectId/String), `name`, `email`, `role` (Admin, Agent, Customer)[cite: 1].
  - **Ticket Schema:** `id`, `title`, `description`, `priority` (Low, Medium, High), `status`, `assignedTo` (User ID), `createdBy` (User ID), timestamps (`createdAt`, `updatedAt`)[cite: 1].
  - **Comment Schema:** `id`, `ticketId` (Ticket ID), `message`, `createdBy` (User ID), `createdAt`[cite: 1].
- [x] **Task 2.2:** Create a seeding script (`database/seed-data`) that populates the collection with at least 3 mock users (e.g., 1 Admin, 1 Agent, 1 Customer) and a few sample tickets to ensure data exists on startup[cite: 1].

---

## Phase 3: Backend API & State Machine Core
*Goal: Build out the business logic and enforce the strict transition rules.*

- [x] **Task 3.1:** Implement the strict Ticket Status State Machine on the backend[cite: 1]. 
  - Enforce these exact valid transitions:
    - `Open` -> `In Progress`[cite: 1]
    - `In Progress` -> `Resolved`[cite: 1]
    - `Resolved` -> `Closed`[cite: 1]
    - `Open` -> `Cancelled`[cite: 1]
    - `In Progress` -> `Cancelled`[cite: 1]
  - **Rule:** Any other transition attempt must throw a `400 Bad Request` validation error[cite: 1].
- [x] **Task 3.2:** Build the CRUD endpoints:
  - `POST /api/tickets` (Create a ticket with backend input validation)[cite: 1].
  - `GET /api/tickets` (List tickets with keyword search and status filtering)[cite: 1].
  - `GET /api/tickets/:id` (Fetch individual ticket details along with its comments)[cite: 1].
  - `PATCH /api/tickets/:id` (Update fields and process state machine checks)[cite: 1].
  - `POST /api/tickets/:id/comments` (Add a comment to a specific ticket)[cite: 1].

---

## Phase 4: Integration Testing
*Goal: Prove the core signature judgment piece (the state machine) functions perfectly.*

- [x] **Task 4.1:** Write integration tests (using Jest/Supertest or Mocha/Chai) targeted specifically at the ticket state machine[cite: 1].
  - Test that a valid transition (e.g., `Open` to `In Progress`) returns a `200 OK` status code[cite: 1].
  - Test that an invalid transition (e.g., `Open` to `Closed`) is blocked and returns a `400 Bad Request`[cite: 1].
- [x] **Task 4.2:** Export the test execution logs directly into `test-results.md`[cite: 1].

---

## Phase 5: Frontend UI Development
*Goal: Build a highly responsive UI that surfaces backend validations transparently.*

- [x] **Task 5.1:** Build the Main Dashboard layout featuring:
  - A comprehensive Ticket List layout[cite: 1].
  - A functional search bar (keyword search) and a status filter dropdown[cite: 1].
  - A "Create Ticket" modal or form interface[cite: 1].
- [x] **Task 5.2:** Build the Ticket Detail View interface:
  - Display all core attributes (Title, Description, Status, Priority, Assignee)[cite: 1].
  - Provide inline editing or a form to update fields[cite: 1].
  - Display an interactive Timeline/List of Comments and a text area to add new comments[cite: 1].
- [x] **Task 5.3:** Implement Front-End State Machine Safeguards:
  - Dynamically disable status dropdown options that violate the state transition rules.
  - Create a prominent error notification system to catch and display backend validation failures if a user bypasses the UI constraints[cite: 1].

---

## Phase 6: Documentation, Review, & Wrap-up
*Goal: Finalize the core lifecycle evidence files required for submission.*

- [x] **Task 6.1:** Generate the project's foundational Markdown documentation:
  - Complete `api-contract.md`, `design-notes.md`, and `tool-workflow.md` using details compiled during development[cite: 1].
- [x] **Task 6.2:** Document any significant bugs caught during testing inside `debugging-notes.md`, making sure to highlight how Cursor assisted in fixing them[cite: 1].
- [x] **Task 6.3:** Complete the `reflection.md` and `pr-description.md` templates[cite: 1].
- [x] **Task 6.4:** Ensure that the final project documentation clearly shows that **no hardcoded secrets or MongoDB connection strings** are committed to the source control[cite: 1].