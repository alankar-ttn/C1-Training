# Database Setup Notes

**Database:** MongoDB Atlas (cloud)  
**ODM:** Mongoose 8.x  
**Connection config:** `backend/config/database.js`

---

## Prerequisites

1. A MongoDB Atlas account and cluster (free tier is sufficient).
2. A database user with read/write permissions.
3. Network access configured (IP allowlist or `0.0.0.0/0` for development).

---

## Environment Variables

Copy the project root `.env.example` to `.env`:

```bash
cp .env.example .env
```

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | Full Atlas connection string | `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/support-tickets?retryWrites=true&w=majority` |
| `PORT` | Backend server port | `5000` |

**Important:** Never commit `.env` to source control. Only `.env.example` with placeholders is tracked.

---

## Getting the Connection String

1. Log in to [MongoDB Atlas](https://cloud.mongodb.com).
2. Select your cluster → **Connect** → **Drivers**.
3. Copy the connection string and replace `<password>` with your database user password.
4. Optionally append a database name (e.g. `/support-tickets`) to isolate this project from other apps on the same cluster.

---

## Schema / Initialization

MongoDB does not require explicit migration files. Mongoose schemas in `backend/models/` define the application schema:

| Model | File | Collection |
|-------|------|------------|
| User | `backend/models/User.js` | `users` |
| Ticket | `backend/models/Ticket.js` | `tickets` |
| Comment | `backend/models/Comment.js` | `comments` |

Collections are created automatically on first document insert.

---

## Seeding

### Automatic (on backend startup)

The backend calls `seedData()` after connecting. If the tickets collection is empty, sample data is inserted.

```bash
cd backend
npm run dev
```

### Manual

```bash
cd backend
npm run seed
```

**Seed script:** `database/seed-data.js`  
**CLI runner:** `backend/scripts/run-seed.js`

### What gets seeded

| Entity | Count | Details |
|--------|-------|---------|
| Users | 3 | Alice Admin, Bob Agent, Carol Customer |
| Tickets | 3 | Password reset, billing discrepancy, dark mode request |
| Comments | 2 | One on each of the first two tickets |

### Idempotent behavior

- Skips seeding if tickets already exist.
- Resolves users by email; falls back to existing database users if seed user creation fails (shared cluster compatibility).

---

## Verifying the Connection

```bash
cd backend
node -e "require('dotenv').config({path:'../.env'}); require('./config/database')().then(() => { console.log('OK'); process.exit(0); }).catch(e => { console.error(e); process.exit(1); })"
```

Expected output: `MongoDB connected successfully.` followed by `OK`.

---

## Troubleshooting

| Symptom | Likely Cause | Fix |
|---------|--------------|-----|
| `querySrv ENOTFOUND` | Placeholder cluster hostname in URI | Replace with real Atlas cluster address |
| `Authentication failed` | Wrong username/password | Update credentials in Atlas and `.env` |
| `IP not whitelisted` | Atlas network access restriction | Add your IP in Atlas → Network Access |
| `E11000 duplicate key` on users | Shared DB with foreign schema | Seed script handles fallback; see `debugging-notes.md` |
| Empty ticket list after seed | Seed skipped due to existing tickets | Run `npm run seed` or clear tickets collection |

---

## Data Persistence

All data is stored in MongoDB Atlas and survives application restarts. Stopping and restarting the backend does not affect stored tickets, comments, or users.
