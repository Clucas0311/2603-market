import express from "express";
const router = express.Router();
export default router;
import requireUser from "#middleware/requireUser";

import {
  getProducts,
  getProductById,
  getOrdersThatIncludeProduct,
} from "#db/queries/products";

router.get("/", async (req, res) => {
  const products = await getProducts();
  res.send(products);
});

router.get("/:id", async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) {
      return res.status(404).send("Product doesn't exist.");
    }
    res.send(product);
  } catch (error) {
    console.error("ERROR FINDING ID", error);
  }
});

router.get("/:id/orders", requireUser, async (req, res, next) => {
  try {
    const { id: productId } = req.params;
    const product = await getProductById(productId);
    if (!product) {
      return res.status(404).send("This product doesn't exist.");
    }
    const getOrders = await getOrdersThatIncludeProduct(productId);
    res.status(200).send(getOrders);
  } catch (error) {
    next(error);
  }
});
