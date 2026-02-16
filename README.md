# Quinvo

A real-time chat application built with **Next.js** and **Express + Socket.IO**, using **PostgreSQL** as the database.

## Features

- **Authentication** — Register, login, logout, and automatic session restoration via JWT (httpOnly cookies)
- **Real-time Messaging** — Instant message delivery powered by Socket.IO
- **Friend System** — Send, accept, and reject friend requests
- **Protected Routes** — Client-side route guards that redirect unauthenticated users
- **Responsive UI** — Collapsible sidebar, Radix UI primitives, and dark mode support

## Tech Stack

| Layer           | Technologies                                                                 |
| --------------- | ---------------------------------------------------------------------------- |
| Frontend        | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Radix UI, Socket.IO Client |
| Backend         | Express 5, Socket.IO 4, TypeScript, PostgreSQL (pg), bcrypt, JWT             |
| Package Manager | pnpm                                                                         |

## Project Structure

```
Quinvo/
├── client/          # Next.js frontend
│   ├── app/         # App router pages & layouts
│   ├── components/  # UI components (Chat, Invites, etc.)
│   ├── contexts/    # React context providers (Auth, Theme)
│   ├── hooks/       # Custom hooks (useAuth, useChatSocket)
│   ├── lib/         # API client helpers
│   └── types/       # Zod schemas & TypeScript types
│
└── server/          # Express backend
    └── src/
        ├── controller/   # Route & socket event handlers
        ├── db/           # Database config & migrations
        ├── middleware/    # Auth middleware (HTTP & Socket.IO)
        ├── models/       # Database query functions
        ├── routes/       # Express route definitions
        └── utils/        # JWT, bcrypt, and shared types
```

## Prerequisites

- **Node.js** ≥ 18
- **pnpm** ≥ 10
- **PostgreSQL** ≥ 14

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/quinvo.git
cd quinvo
```

### 2. Set up the database

Create a PostgreSQL database and run the migration script:

```sql
-- Create the database
CREATE DATABASE freshlychateddb;
```

Then apply the schema:

```bash
psql -U postgres -d freshlychateddb -f server/src/db/migrations.sql
```

This creates the following tables:

| Table        | Purpose                                            |
| ------------ | -------------------------------------------------- |
| `Users`      | User accounts (id, username, email, password hash) |
| `UserChats`  | Friend/chat relationships between users            |
| `PendingReq` | Pending friend requests                            |
| `Message`    | Chat messages                                      |

### 3. Configure environment variables

**Server** — create `server/.env`:

```env
JWT_SECRET=your_jwt_secret_key
```

> Database credentials are currently configured in `server/src/db/config.ts` (host: `localhost`, port: `5432`, database: `freshlychateddb`, user: `postgres`, password: `password`). Update them as needed.

**Client** — create `client/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 4. Install dependencies

```bash
# From the root directory
pnpm install

# Or install each workspace separately
cd client && pnpm install
cd ../server && pnpm install
```

### 5. Run the development servers

**Start the backend** (runs on port 5000):

```bash
cd server
pnpm dev
```

**Start the frontend** (runs on port 3000):

```bash
cd client
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### REST (HTTP)

| Method | Endpoint         | Description                           |
| ------ | ---------------- | ------------------------------------- |
| `POST` | `/auth/login`    | Log in with email/username + password |
| `POST` | `/auth/register` | Create a new account                  |
| `GET`  | `/auth/session`  | Restore session from cookie           |
| `GET`  | `/auth/logout`   | Log out and clear session cookie      |

### Socket.IO (`/chat` namespace)

| Event                 | Direction       | Description                                    |
| --------------------- | --------------- | ---------------------------------------------- |
| `chat:init`           | Client → Server | Initialize connection, fetch chats, join rooms |
| `chat:user_chats`     | Server → Client | Deliver the user's chat list                   |
| `chat:send_request`   | Client → Server | Send a friend request by username              |
| `chat:new_pending`    | Server → Client | Notify user of a new pending request           |
| `chat:reject_request` | Client → Server | Reject a friend request                        |
| `chat:message`        | Bidirectional   | Send / receive a chat message                  |
| `chat:new_chat`       | Server → Client | Notify both users when a request is accepted   |

## License

ISC
