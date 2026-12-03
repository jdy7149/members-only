const pool = require('./pool');

const userFields = `
  id, username, first_name AS "firstName", last_name AS "lastName",
  is_member AS "isMember", is_admin AS "isAdmin", created_at AS "createdAt"
`;

const messageFields = `
  messages.id, messages.title, messages.content,
  messages.user_id AS "userId", messages.created_at AS "createdAt"
`;

const selectMessages = `
  SELECT ${messageFields}, users.first_name AS "firstName",
         users.last_name AS "lastName"
    FROM messages
    JOIN users ON users.id = messages.user_id
`;

// Users
async function findUserById(id) {
  const { rows } = await pool.query(
    `SELECT ${userFields}
       FROM users
      WHERE id = $1`,
    [id],
  );

  return rows[0];
}

async function findUserByName(username) {
  const { rows } = await pool.query(
    `SELECT ${userFields}, password
       FROM users
      WHERE username = $1`,
    [username],
  );

  return rows[0];
}

async function createUser({ username, passwordHash, firstName, lastName }) {
  const { rows } = await pool.query(
    `INSERT INTO users (username, password, first_name, last_name)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (username) DO NOTHING
     RETURNING ${userFields}`,
    [username, passwordHash, firstName, lastName],
  );

  return rows[0];
}

async function updateUserAsMember(id) {
  const { rows } = await pool.query(
    `UPDATE users
        SET is_member = TRUE
      WHERE id = $1
      RETURNING ${userFields}`,
    [id],
  );

  return rows[0];
}

async function updateUserAsAdmin(id) {
  const { rows } = await pool.query(
    `UPDATE users
        SET is_admin = TRUE
      WHERE id = $1
        AND is_member = TRUE
      RETURNING ${userFields}`,
    [id],
  );

  return rows[0];
}

// Messages
async function getAllMessages() {
  const { rows } = await pool.query(
    `${selectMessages}
    ORDER BY messages.created_at DESC, messages.id DESC`,
  );

  return rows;
}

async function findMessageById(id) {
  const { rows } = await pool.query(
    `${selectMessages}
     WHERE messages.id = $1`,
    [id],
  );

  return rows[0];
}

async function createMessage(userId, { title, content }) {
  const { rows } = await pool.query(
    `INSERT INTO messages (user_id, title, content)
     VALUES ($1, $2, $3)
     RETURNING ${messageFields}`,
    [userId, title, content],
  );

  return rows[0];
}

async function deleteMessageById(id) {
  const { rowCount } = await pool.query('DELETE FROM messages WHERE id = $1', [
    id,
  ]);

  return rowCount > 0;
}

module.exports = {
  findUserById,
  findUserByName,
  createUser,
  updateUserAsMember,
  updateUserAsAdmin,
  getAllMessages,
  findMessageById,
  createMessage,
  deleteMessageById,
};
