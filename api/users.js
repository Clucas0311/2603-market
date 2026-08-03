import express from "express";
import bcrypt from "bcrypt";
import { createUser, getUserByUsername } from "#db/queries/users";
import { createToken, verifyToken } from "#utils/jwt";

const router = express.Router();
export default router;

router.post("/register", async (req, res) => {
  if (!req.body) {
    return res.status(400).send("Request body is required");
  }

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).send("You need a password and a username bro");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await createUser(username, hashedPassword);
  const token = createToken({ id: newUser.id });
  return res.status(201).send(token);
});

router.post("/login", async (req, res) => {
  if (!req.body) {
    return res.status(400).send("Request body is required");
  }
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).send("Request body requires username and password.");
  }
  const user = await getUserByUsername(username);
  console.log("USER:", user);
  if (!user) {
    return res.status(401).send("Invalid username or password");
  }
  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    return res.status(401).send("Invalid username or password");
  }
  const token = createToken({ id: user.id });
  return res.send(token);
});
