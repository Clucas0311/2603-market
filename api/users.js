import express from "express";
import { createUser } from "#db/queries/users";
import requireBody from "#middleware/requireBody";
import { createToken } from "#utils/jwt";

const router = express.Router();

router.post(
  "/register",
  requireBody(["username", "password"]),
  async (req, res, next) => {
    try {
      const user = await createUser(req.body);

      const token = createToken({
        id: user.id,
      });

      res.status(201).send(token);
    } catch (error) {
      next(error);
    }
  },
);

export default router;
