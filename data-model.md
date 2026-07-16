# Data Model

**Database:** MongoDB Atlas  
**ODM:** Mongoose  
**Schema definition:** `backend/models/`

MongoDB is schemaless at the database level; Mongoose schemas serve as the application-level schema and validation layer. No separate migration files are required — collections are created on first write.

---

## Entity Relationship

```
┌──────────┐         ┌──────────┐         ┌──────────┐
│   User   │◄────────│  Ticket  │────────►│ Comment  │
│          │ createdBy│          │ ticketId│          │
│          │◄────────│          │         │          │
│          │ assignedTo│         │         │ createdBy│
└──────────┘         └──────────┘         └──────────┘
```

---

## User

**Collection:** `users`  
**File:** `backend/models/User.js`  
**Purpose:** Seeded only — no user-management UI in Core.

| Field | Type | Required | Constraints | Notes |
|-------|------|----------|-------------|-------|
| `_id` | ObjectId | Auto | Primary key | Exposed as `id` in JSON |
| `name` | String | Yes | Trimmed | Display name |
| `email` | String | Yes | Unique, lowercase | Used for seed lookup |
| `role` | String | Yes | Enum: `Admin`, `Agent`, `Customer` | |
| `createdAt` | Date | Auto | Mongoose timestamps | |
| `updatedAt` | Date | Auto | Mongoose timestamps | |

### Seed Data

| Name | Email | Role |
|------|-------|------|
| Alice Admin | alice.admin@example.com | Admin |
| Bob Agent | bob.agent@example.com | Agent |
| Carol Customer | carol.customer@example.com | Customer |

---

## Ticket

**Collection:** `tickets`  
**File:** `backend/models/Ticket.js`

| Field | Type | Required | Constraints | Notes |
|-------|------|----------|-------------|-------|
| `_id` | ObjectId | Auto | Primary key | Exposed as `id` in JSON |
| `title` | String | Yes | Trimmed | |
| `description` | String | Yes | Trimmed | |
| `priority` | String | Yes | Enum: `Low`, `Medium`, `High`; default `Medium` | |
| `status` | String | Yes | Enum: `Open`, `In Progress`, `Resolved`, `Closed`, `Cancelled`; default `Open` | State machine enforced in controller |
| `assignedTo` | ObjectId → User | No | Nullable | Reference to assignee |
| `createdBy` | ObjectId → User | Yes | | Reference to creator |
| `createdAt` | Date | Auto | Mongoose timestamps | |
| `updatedAt` | Date | Auto | Mongoose timestamps | |

### Status State Machine

| Current Status | Allowed Next Statuses |
|----------------|----------------------|
| Open | In Progress, Cancelled |
| In Progress | Resolved, Cancelled |
| Resolved | Closed |
| Closed | _(terminal)_ |
| Cancelled | _(terminal)_ |

---

## Comment

**Collection:** `comments`  
**File:** `backend/models/Comment.js`

| Field | Type | Required | Constraints | Notes |
|-------|------|----------|-------------|-------|
| `_id` | ObjectId | Auto | Primary key | Exposed as `id` in JSON |
| `ticketId` | ObjectId → Ticket | Yes | | Parent ticket |
| `message` | String | Yes | Trimmed | Comment body |
| `createdBy` | ObjectId → User | Yes | | Comment author |
| `createdAt` | Date | Auto | `timestamps: { createdAt: true, updatedAt: false }` | No `updatedAt` |

---

## JSON Serialization

All models use a `toJSON` transform that:
- Maps `_id` → `id` (string)
- Removes `_id` and `__v` from API responses
- Populates `createdBy`, `assignedTo` references where applicable

---

## Indexes

| Collection | Index | Source |
|------------|-------|--------|
| `users` | `email` (unique) | Mongoose schema |
| `tickets` | _(default `_id` only)_ | |
| `comments` | _(default `_id` only)_ | |

---

## Seed Script

**File:** `database/seed-data.js`  
**Runner:** `backend/scripts/run-seed.js` (`npm run seed`)

Seeds 3 tickets and 2 comments when the tickets collection is empty. Resolves users by email or falls back to existing database users on shared clusters.
