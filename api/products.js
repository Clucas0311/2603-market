import express from "express";
import { getProducts, getProductById } from "#db/queries/products";
import requireUser from "#middleware/requireUser";
import { getOrdersByProductId } from "#db/queries/products_orders";

const router = express.Router();
export default router;

router.get("/", async (req, res) => {
  const products = await getProducts();
  return res.send(products);
});

router.get("/:id", async (req, res) => {
  const product = await getProductById(req.params.id);
  if (!product) return res.status(404).send("product not found");
  return res.send(product);
});

router.get("/:id/orders", requireUser, async (req, res) => {
  const product = await getProductById(req.params.id);

  if (!product) {
    return res.status(404).send("product not found");
  }
  const orders = await getOrdersByProductId(product.id, req.user.id);
  return res.send(orders);
});
