import db from "#db/client";

export async function createUser(username, password) {
  const sql = `
INSERT INTO users
(username, password)
VALUES
($1, $2)
RETURNING *`;
  const {
    rows: [newUser],
  } = await db.query(sql, [username, password]);
  return newUser;
}

export async function getUserByUsername(username) {
  const logIn = await db.query(
    `
  SELECT * FROM users WHERE username = $1;`,
    [username],
  );
  return logIn.rows[0];
}

export async function getUserById(id) {
  const user = await db.query(
    `
  SELECT * FROM users WHERE id = $1;`,
    [id],
  );
  return user.rows[0];
}
