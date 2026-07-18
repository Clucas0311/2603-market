import express from "express";
const router = express.Router();
export default router;

import {
  createOrder,
  createOrderedProduct,
  getOrders,
  getOrdersById,
  etOrdersByUserId,
  getProductsByIdAndOrder,
} from "#db/queries/orders";
import { getProductById } from "#db/queries/products";
import { getProducts } from "#db/queries/products";
import requireUser from "#middleware/requireUser";
import { verifyToken } from "#utils/jwt";
import requireBody from "#middleware/requireBody";

//array of orders
// router.get("/", requireUser, async (req, res) => {
//   const orders = await getOrders();
//   res.send(orders);
// });

router.get("/", requireUser, async (req, res) => {
  const orders = await getOrdersByUserId(req.user.id);
  res.send(orders);
});

//single orders by id
router.get("/:id", requireUser, async (req, res) => {
  const order = await getOrdersById(req.params.id);

  if (!order) {
    return res.status(404).send("Order not found.");
  }

  if (order.user_id !== req.user.id) {
    return res.status(403).send("You are not authorized to view this order.");
  }
  res.send(order);
});

//post = req body has no date
//create new order by logged in user
router.post("/", requireUser, requireBody(["date"]), async (req, res) => {
  const { date, note } = req.body;

  //if no date
  if (!date) {
    return res.status(400).send(" Date is required.");
  }
  const order = await createOrder({
    date,
    note,
    user_id: req.user.id,
  });
  res.status(201).send(order);
});

//post products by orders
router.post("/:id/products", requireUser, async (req, res) => {
  //order from database
  const order = await getOrdersById(req.params.id);
  //if order doesnt exist
  if (!order) {
    return res.status(404).send("Order not found.");
  }
  //if logged in user didnt make the order
  if (order.user_id !== req.user.id) {
    return res.status(403).send("You are not authorized to view this order.");
  }

  //error handling for if no product id and quantity
  const { productId, quantity } = req.body;

  if (!productId || !quantity) {
    return res.status(400).send("ProductId and Quantity is required.");
  }

  //   //if productid reference product that doesnt exist
  const product = await getProductById(productId);
  if (!product) {
    return res.status(400).send("Id is required.");
  }

  const orders_products = await createOrderedProduct({
    order_id: order.id,
    product_id: productId,
    quantity,
  }); //takes name and adds to array
  res.status(201).send(orders_products); //201 means created
  //since its newly created request use response.status
});
