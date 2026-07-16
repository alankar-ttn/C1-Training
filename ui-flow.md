# UI Flow

**Frontend:** React (Vite) — `frontend/src/`  
**Navigation:** Simple state toggle (no router) between Dashboard and Ticket Detail.

---

## Application Shell

```
App
├── ErrorNotification (global banner)
├── Dashboard (default view)
│   ├── Search + Status Filter toolbar
│   ├── TicketList
│   └── CreateTicketModal
└── TicketDetail (when ticket selected)
    ├── Ticket attributes + inline edit form
    ├── Comments timeline
    └── Add comment form
```

---

## Flow 1: View Ticket List

```mermaid
flowchart LR
    A[App loads] --> B[Fetch users]
    B --> C[Dashboard renders]
    C --> D[Fetch tickets]
    D --> E[Display ticket list]
```

1. App bootstraps and loads users for dropdowns.
2. Dashboard fetches all tickets from `GET /api/tickets`.
3. Tickets display in a list with title, status badge, priority badge, assignee, and last updated.

---

## Flow 2: Search and Filter

```mermaid
flowchart LR
    A[User types keyword] --> B[250ms debounce]
    B --> C["GET /api/tickets?keyword=..."]
    D[User selects status] --> E["GET /api/tickets?status=..."]
    C --> F[Update ticket list]
    E --> F
```

- Keyword search is debounced (250ms) to reduce API calls.
- Status filter sends exact status match.
- Both can be combined: `?keyword=billing&status=Open`.

---

## Flow 3: Create Ticket

```mermaid
flowchart LR
    A[Click Create Ticket] --> B[Open modal]
    B --> C[Fill form]
    C --> D[Submit]
    D --> E["POST /api/tickets"]
    E -->|201| F[Close modal + navigate to detail]
    E -->|400/404| G[Show error banner]
```

**Form fields:** title, description, priority, createdBy (required), assignedTo (optional).

On success, the modal closes and the app navigates to the new ticket's detail view.

---

## Flow 4: View and Edit Ticket

```mermaid
flowchart LR
    A[Click ticket in list] --> B[TicketDetail loads]
    B --> C["GET /api/tickets/:id"]
    C --> D[Display attributes + comments]
    D --> E[User edits fields]
    E --> F[Click Save]
    F --> G["PATCH /api/tickets/:id"]
    G -->|200| H[Refresh ticket data]
    G -->|400| I[Show error banner]
```

**Editable fields:** title, description, priority, status, assignedTo.

**Status dropdown behavior:**
- Options that violate the state machine (based on last saved status) are **disabled**.
- If a user bypasses the UI, the backend rejects invalid transitions and the error banner displays the message.

---

## Flow 5: Add Comment

```mermaid
flowchart LR
    A[User types comment] --> B[Select author]
    B --> C[Submit]
    C --> D["POST /api/tickets/:id/comments"]
    D -->|201| E[Append to timeline]
    D -->|400/404| F[Show error banner]
```

Comments display in chronological order with author name, role, and timestamp.

---

## Error Handling UX

| Trigger | UI Response |
|---------|-------------|
| API validation error (`400`) | Red `ErrorNotification` banner at top of page |
| Not found (`404`) | Error banner with message |
| Network failure | Error banner with error message |
| User dismisses error | Banner closes via dismiss button |

---

## Responsive Behavior

- Dashboard ticket list uses a table on desktop and card-style rows on mobile.
- Forms and modals are usable on narrow viewports.
- Status and priority use color-coded badges for quick scanning.
