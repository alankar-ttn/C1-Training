# API Contract

**Base URL:** `http://localhost:5000/api` (development)

All error responses use this shape:

```json
{
  "error": "Human-readable error message"
}
```

---

## Health Check

### `GET /health`

**Response `200 OK`**

```json
{
  "status": "ok",
  "message": "Support Ticket API is running"
}
```

---

## Users

### `GET /users`

List users for assignee/creator dropdowns in the UI.

**Response `200 OK`**

```json
[
  {
    "id": "6777b0603519e26049cd39fc",
    "name": "Carol Customer",
    "email": "carol.customer@example.com",
    "role": "Customer"
  }
]
```

---

## Tickets

### `POST /tickets`

Create a new support ticket.

**Request Body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Ticket title |
| `description` | string | Yes | Ticket description |
| `createdBy` | string (User ID) | Yes | Creator user ID |
| `priority` | string | No | `Low`, `Medium`, or `High` (default: `Medium`) |
| `assignedTo` | string (User ID) | No | Assignee user ID |

**Response `201 Created`** — Ticket object with populated `createdBy` and `assignedTo`.

**Error Responses**

| Status | Condition |
|--------|-----------|
| `400` | Missing/invalid fields |
| `404` | Referenced user not found |

---

### `GET /tickets`

List tickets with optional filtering.

**Query Parameters**

| Param | Type | Description |
|-------|------|-------------|
| `keyword` | string | Case-insensitive search in title and description |
| `status` | string | Exact status filter (`Open`, `In Progress`, `Resolved`, `Closed`, `Cancelled`) |

**Response `200 OK`** — Array of ticket objects sorted by `updatedAt` descending.

---

### `GET /tickets/:id`

Fetch a single ticket with its comments.

**Response `200 OK`**

```json
{
  "id": "6a57808efbd1b00503a3fc47",
  "title": "Cannot reset password",
  "description": "Customer is unable to receive password reset emails.",
  "priority": "High",
  "status": "Open",
  "assignedTo": { "id": "...", "name": "Bob Agent", "email": "...", "role": "Agent" },
  "createdBy": { "id": "...", "name": "Carol Customer", "email": "...", "role": "Customer" },
  "createdAt": "2026-07-15T12:43:58.518Z",
  "updatedAt": "2026-07-15T12:43:58.518Z",
  "comments": [
    {
      "id": "...",
      "ticketId": "...",
      "message": "Checked mail server logs.",
      "createdBy": { "id": "...", "name": "Bob Agent", "role": "Agent" },
      "createdAt": "2026-07-15T12:44:00.000Z"
    }
  ]
}
```

**Error Responses**

| Status | Condition |
|--------|-----------|
| `400` | Invalid ticket ID |
| `404` | Ticket not found |

---

### `PATCH /tickets/:id`

Update ticket fields. Status changes are validated by the state machine.

**Request Body** (all fields optional)

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Updated title |
| `description` | string | Updated description |
| `priority` | string | `Low`, `Medium`, or `High` |
| `status` | string | New status (must be a valid transition) |
| `assignedTo` | string \| null | Assignee user ID, or `null` to unassign |

**Valid Status Transitions**

| From | Allowed To |
|------|------------|
| `Open` | `In Progress`, `Cancelled` |
| `In Progress` | `Resolved`, `Cancelled` |
| `Resolved` | `Closed` |
| `Closed` | _(none)_ |
| `Cancelled` | _(none)_ |

**Response `200 OK`** — Updated ticket object.

**Error Responses**

| Status | Condition |
|--------|-----------|
| `400` | Validation error or invalid status transition |
| `404` | Ticket or user not found |

**Invalid Transition Example**

```json
{
  "error": "Invalid status transition from \"Open\" to \"Closed\"."
}
```

---

### `POST /tickets/:id/comments`

Add a comment to a ticket.

**Request Body**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `message` | string | Yes | Comment text |
| `createdBy` | string (User ID) | Yes | Author user ID |

**Response `201 Created`** — Comment object with populated `createdBy`.

**Error Responses**

| Status | Condition |
|--------|-----------|
| `400` | Missing/invalid fields |
| `404` | Ticket or user not found |

---

## Data Models (JSON representation)

### User

| Field | Type | Values |
|-------|------|--------|
| `id` | string | MongoDB ObjectId |
| `name` | string | |
| `email` | string | |
| `role` | string | `Admin`, `Agent`, `Customer` |

### Ticket

| Field | Type | Values |
|-------|------|--------|
| `id` | string | MongoDB ObjectId |
| `title` | string | |
| `description` | string | |
| `priority` | string | `Low`, `Medium`, `High` |
| `status` | string | `Open`, `In Progress`, `Resolved`, `Closed`, `Cancelled` |
| `assignedTo` | User \| null | |
| `createdBy` | User | |
| `createdAt` | ISO date | |
| `updatedAt` | ISO date | |

### Comment

| Field | Type | Values |
|-------|------|--------|
| `id` | string | MongoDB ObjectId |
| `ticketId` | string | Ticket ObjectId |
| `message` | string | |
| `createdBy` | User | |
| `createdAt` | ISO date | |
