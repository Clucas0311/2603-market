import express from "express";

const router = express.Router();
export default router;

import { createUser, getUserByUsernameAndPassword } from "#db/queries/users";
import requireBody from "#middleware/requireBody";
import { createToken } from "#utils/jwt";
import { token } from "morgan";

//REGISTER
router.post(
  "/register",
  requireBody(["username", "password"]),
  async (req, res) => {
    const { username, password } = req.body;
    const user = await createUser({ username, password });
    const token = createToken({ id: user.id, username: user.username });
    res.status(201).send(token);
  },
);

//LOGIN
router.post(
  "/login",
  requireBody(["username", "password"]),
  async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await getUserByUsernameAndPassword({ username, password });

      if (!user) return res.status(401).send("Invalid username or password.");

      const token = createToken({
        id: user.id,
        username: user.username,
      });

      res.status(200).send(token);
    } catch (error) {
      console.log("Login Error:", error);
      res.status(500).send(error.message);
    }
  },
);
