# Members-Only

Built for [The Odin Project](https://www.theodinproject.com/lessons/node-path-nodejs-members-only).

[🔗 Live Preview](https://members-only-uc30.onrender.com/)

## Local setup

Create a PostgreSQL database and put its connection string in `.env.local`. `DATABASE_URL` is the only required variable.

```sh
npm ci
node --env-file=.env.local db/populatedb.js
npm run dev
```

Open `http://localhost:3000`. To use `.env`, initialize with `node --env-file=.env db/populatedb.js` and start with `node --env-file=.env app.js`.

## Database schema

```mermaid
erDiagram
    users ||--o{ messages : writes

    users {
        integer id PK
        varchar(100) username UK
        text password "bcrypt hash"
        varchar(100) first_name
        varchar(100) last_name
        boolean is_member
        boolean is_admin
        timestamptz created_at
    }

    messages {
        integer id PK
        varchar(255) title
        text content
        integer user_id FK
        timestamptz created_at
    }
```
