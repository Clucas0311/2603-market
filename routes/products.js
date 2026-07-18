import express from "express";
const router = express.Router();
export default router;

import {
  getProducts,
  getProductById,
  getOrdersByIdAndProduct,
} from "#db/queries/products";
import requireUser from "#middleware/requireUser";
import { verifyToken } from "#utils/jwt";

//array of products
router.get("/", async (req, res) => {
  const products = await getProducts();
  res.send(products);
});

//single products by id
router.get("/:id", async (req, res) => {
  const product = await getProductById(req.params.id); //get id from param
  if (!product) {
    return res.status(404).send("Product not found.");
  }
  res.send(product);
});

//get orders for product
router.get("/:id/orders", requireUser, async (req, res) => {
  const product = await getProductById(req.params.id);

  if (!product) {
    return res.status(404).send("Product not found.");
  }

  const orders = await getOrdersByIdAndProduct(req.user.id, req.params.id);
  res.send(orders);
});
