import express from "express";
import {
  addProductToOrder,
  createOrder,
  getOrderById,
  getOrdersByUserId,
  getProductsByOrderId,
} from "#db/queries/orders";
import { getProductById } from "#db/queries/products";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";

const router = express.Router();

router.use(requireUser);

router.post("/", requireBody(["date"]), async (req, res, next) => {
  try {
    const order = await createOrder({
      date: req.body.date,
      note: req.body.note,
      user_id: req.user.id,
    });

    res.status(201).send(order);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const orders = await getOrdersByUserId(req.user.id);

    res.send(orders);
  } catch (error) {
    next(error);
  }
});

router.post(
  "/:id/products",
  async (req, res, next) => {
    try {
      const order = await getOrderById(req.params.id);

      if (!order) {
        return res.status(404).send("Order not found.");
      }

      if (order.user_id !== req.user.id) {
        return res.status(403).send("Forbidden.");
      }

      next();
    } catch (error) {
      next(error);
    }
  },
  requireBody(["productId", "quantity"]),
  async (req, res, next) => {
    try {
      const product = await getProductById(req.body.productId);

      if (!product) {
        return res.status(400).send("Product not found.");
      }

      const orderProduct = await addProductToOrder({
        order_id: Number(req.params.id),
        product_id: req.body.productId,
        quantity: req.body.quantity,
      });

      res.status(201).send(orderProduct);
    } catch (error) {
      next(error);
    }
  },
);

router.get("/:id/products", async (req, res, next) => {
  try {
    const order = await getOrderById(req.params.id);

    if (!order) {
      return res.status(404).send("Order not found.");
    }

    if (order.user_id !== req.user.id) {
      return res.status(403).send("Forbidden.");
    }

    const products = await getProductsByOrderId(req.params.id);

    res.send(products);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const order = await getOrderById(req.params.id);

    if (!order) {
      return res.status(404).send("Order not found.");
    }

    if (order.user_id !== req.user.id) {
      return res.status(403).send("Forbidden.");
    }

    res.send(order);
  } catch (error) {
    next(error);
  }
});

export default router;
