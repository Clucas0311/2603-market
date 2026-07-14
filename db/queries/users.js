import db from "#db/client";

export async function createUser(username, password) {
  const sql = `
        INSERT INTO users
            (username, password)
        VALUES 
            ($1, $2)
        RETURNING id, username
    `;

  const {
    rows: [user],
  } = await db.query(sql, [username, password]);
  return user;
}

export async function getUserById(id) {
  const sql = `
        SELECT username 
        FROM users
        WHERE id = $1
        RETURNING *
    `;

  const { rows: user } = await db.query(sql, [id]);
  return user;
}
