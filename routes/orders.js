import express from "express";
const router = express.Router();
export default router;

import { createOrder, getOrders, getOrderById } from "#db/queries/orders";
import { changeQuantityToOrder } from "#db/queries/orders_products";
import { getProductsByOrderId } from "#db/queries/products";
import requireUser from "#middleware/requireUser";
import requireBody from "#middleware/requireBody";

router.use(requireUser);

router.post("/", requireBody(["date"]), async (req, res) => {
  try {
    const { date, note } = req.body;
    const userId = req.user.id;
    const order = await createOrder(date, note, userId);
    res.status(201).send(order);
  } catch (error) {
    console.error(error);
  }
});

router.post(
  "/:id/products",
  requireBody(["productId", "quantity"]),
  async (req, res, next) => {
    try {
      const { productId, quantity } = req.body;
      const { id: orderId } = req.params;

      const changeQuantity = await changeQuantityToOrder(
        orderId,
        productId,
        quantity,
      );
      res.status(201).send(changeQuantity);
    } catch (error) {
      next(error);
    }
  },
);

router.get("/", async (req, res) => {
  try {
    const orders = await getOrders(req.user.id);
    res.send(orders);
  } catch (error) {
    console.error(error);
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const orderById = await getOrderById(id);

    if (!orderById) {
      return res.status(404).send("Order does not exist");
    }

    if (!req.user || orderById.user_id !== req.user.id) {
      return res.status(403).send("Must be logged in to see this order.");
    }

    res.status(200).send(orderById);
  } catch (error) {
    console.error("ERROR FETCHING ORDER BY ID", error);
  }
});

router.get("/:id/products", async (req, res) => {
  try {
    const { id } = req.params;
    const products = await getProductsByOrderId(id);
    res.status(200).send(products);
  } catch (error) {
    console.error("THERE WAS AN ERROR GETTING PRODUCTS FROM ORDER ID", error);
  }
});
