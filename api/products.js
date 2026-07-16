import express from "express";
import {
  getProductById,
  getProducts,
  getOrdersByProductAndUser,
} from "#db/queries/products";
import requireUser from "#middleware/requireUser";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const products = await getProducts();

    res.send(products);
  } catch (error) {
    next(error);
  }
});

router.get(
  "/:id/orders",
  async (req, res, next) => {
    try {
      const { id } = req.params;

      const product = await getProductById(id);

      if (!product) {
        return res.status(404).send("Product not found.");
      }

      next();
    } catch (error) {
      next(error);
    }
  },
  requireUser,
  async (req, res, next) => {
    try {
      const { id } = req.params;

      const orders = await getOrdersByProductAndUser(id, req.user.id);

      res.send(orders);
    } catch (error) {
      next(error);
    }
  },
);

router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await getProductById(id);

    if (!product) {
      return res.status(404).send("Product not found.");
    }

    res.send(product);
  } catch (error) {
    next(error);
  }
});

export default router;
