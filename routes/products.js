import express from "express";
const router = express.Router();
export default router;

import { getProducts, getProductById } from "#db/queries/products";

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
