import express from "express";
const router = express.Router();

import requireUser from "#middleware/requireUser";

import { getOrderById } from "#db/queries/orders";

router.get("/:id", requireUser, async (req, res, next) => {
  try {
    const order = await getOrderById(req.params.id);

    if (!order) {
      return res.status(404).send("Order not found.");
    }

    if (order.user_id !== req.user.id) {
      return res.status(403).send("Forbidden");
    }

    res.send(order);
  } catch (err) {
    next(err);
  }
});

export default router;
