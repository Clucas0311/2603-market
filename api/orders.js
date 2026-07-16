import express from "express";
import {
  addProductToOrder,
  createOrder,
  getOrdersByUser,
  getProductsByOrder,
} from "#db/queries/orders";
import { getProductById } from "#db/queries/products";
import requireBody from "#middleware/requireBody";
import requireOrderOwner from "#middleware/requireOrderOwner";
import requireUser from "#middleware/requireUser";

const router = express.Router();

router.use(requireUser);

router.post("/", requireBody(["date"]), async (req, res, next) => {
  try {
    const { date, note } = req.body;

    const order = await createOrder(date, note, req.user.id);

    res.status(201).send(order);
  } catch (error) {
    next(error);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const orders = await getOrdersByUser(req.user.id);

    res.send(orders);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", requireOrderOwner, async (req, res, next) => {
  try {
    res.send(req.order);
  } catch (error) {
    next(error);
  }
});

router.post(
  "/:id/products",
  requireOrderOwner,
  requireBody(["productId", "quantity"]),
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const { productId, quantity } = req.body;

      const product = await getProductById(productId);

      if (!product) {
        return res.status(400).send("Product does not exist.");
      }

      const orderProduct = await addProductToOrder(id, productId, quantity);

      res.status(201).send(orderProduct);
    } catch (error) {
      next(error);
    }
  },
);

router.get("/:id/products", requireOrderOwner, async (req, res, next) => {
  try {
    const { id } = req.params;

    const products = await getProductsByOrder(id);

    res.send(products);
  } catch (error) {
    next(error);
  }
});

export default router;
