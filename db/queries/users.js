import bcrypt from "bcrypt";
import db from "#db/client";

const SALT_ROUNDS = 10;
export async function createUser({ username, password }) {
  const hashedPassword = await bcrypt.hash(password, 10);

  //post request = insert
  const sql = `
  INSERT INTO users (username, password)
  VALUES ($1, $2)
  RETURNING id, username;
  `; //dont show password

  const values = [username, hashedPassword];
  const { rows } = await db.query(sql, values);
  return rows[0];
}

//LOGIN
export async function getUserByUsernameAndPassword({ username, password }) {
  const sql = `
  SELECT id, username, password
  FROM users
  WHERE username = $1
  `;
  const {
    rows: [user],
  } = await db.query(sql, [username]);
  if (!user) return null;

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return null;
  return user;
}

//user by id
export async function getUserById(id) {
  const sql = `
    SELECT id, username
    FROM users
    WHERE id = $1;
  `;

  const {
    rows: [user],
  } = await db.query(sql, [id]);

  return user;
}
