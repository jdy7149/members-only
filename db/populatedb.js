const { Client } = require("pg");
const bcrypt = require("bcryptjs");

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required.");
}

const SQL = `
CREATE TABLE IF NOT EXISTS users (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    is_member BOOLEAN NOT NULL DEFAULT FALSE,
    is_admin BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS messages (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
`;

async function seed(client) {
  const passwordHash = await bcrypt.hash(
    process.env.SEED_PASSWORD,
    10
  );

  await client.query(
    `
    WITH inserted_users AS (
        INSERT INTO users (
            username,
            password,
            first_name,
            last_name,
            is_member,
            is_admin
        )
        VALUES
            ('alice', $1, 'Alice', 'Smith', FALSE, FALSE),
            ('bob', $1, 'Bob', 'Johnson', TRUE, FALSE),
            ('admin', $1, 'Club', 'Admin', TRUE, TRUE)
        ON CONFLICT (username) DO NOTHING
        RETURNING id, username
    )
    INSERT INTO messages (title, content, user_id)
    SELECT
        'Hello from ' || username,
        'Welcome to the clubhouse!',
        id
    FROM inserted_users;
    `,
    [passwordHash]
  );
}

async function main() {
  const client = new Client({ connectionString });

  await client.connect();

  try {
    await client.query("BEGIN");

    await client.query(SQL);

    if (process.env.SEED_PASSWORD) {
      await seed(client);
    }

    await client.query("COMMIT");

    console.log("Database initialized successfully.");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
