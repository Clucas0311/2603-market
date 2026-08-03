import express from "express";
import { createOrder, getOrders, getOrderById } from "#db/queries/orders";
import { getProductById } from "#db/queries/products";
import requireUser from "#middleware/requireUser";
import getUserFromToken from "#middleware/getUserFromToken";
import {
  addProductToOrder,
  getOrdersByProductId,
  getProductsInOrder,
} from "#db/queries/products_orders";

const router = express.Router();
export default router;

router.post("/:id/products", requireUser, async (req, res) => {
  const order = await getOrderById(req.params.id);
  if (!order) {
    return res.status(404).send("order not found");
  }
  if (order.user_id !== req.user.id) {
    return res.status(403).send("Not your order");
  }
  const { productId, quantity } = req.body;
  if (!productId || !quantity) {
    return res.status(400).send("request needs a product ID and quantity");
  }

  const productexists = await getProductById(productId);
  if (!productexists) {
    return res.status(400).send("product not found");
  }

  const addedToOrder = await addProductToOrder(order.id, productId, quantity);
  return res.status(201).send(addedToOrder);
});

router.get("/:id/products", requireUser, async (req, res) => {
  const order = await getOrderById(req.params.id);
  if (!order) {
    return res.status(404).send("order not found");
  }
  if (order.user_id !== req.user.id) {
    return res.status(403).send("Not your order");
  }
  const products = await getProductsInOrder(order.id, order.user_id);
  return res.send(products);
});

router.get("/", requireUser, async (req, res) => {
  const orders = await getOrders(req.user.id);
  return res.send(orders);
});

router.post("/", requireUser, async (req, res) => {
  if (!req.body) {
    return res.status(400).send("Request body is required");
  }

  const { date, note } = req.body;

  if (!date) {
    return res.status(400).send("request body requires a date");
  }
  const newOrder = await createOrder(date, note, req.user.id);
  return res.status(201).send(newOrder);
});

router.get("/:id", requireUser, async (req, res) => {
  const order = await getOrderById(req.params.id);
  if (!order) {
    return res.status(404).send("order not found");
  }
  if (order.user_id !== req.user.id) {
    return res.status(403).send("Not your order");
  }
  return res.send(order);
});
