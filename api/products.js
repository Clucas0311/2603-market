import express from "express";
import {
  getOrdersByProductAndUser,
  getProductById,
  getProducts,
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
      const product = await getProductById(req.params.id);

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
      const orders = await getOrdersByProductAndUser(
        req.params.id,
        req.user.id,
      );

      res.send(orders);
    } catch (error) {
      next(error);
    }
  },
);

router.get("/:id", async (req, res, next) => {
  try {
    const product = await getProductById(req.params.id);

    if (!product) {
      return res.status(404).send("Product not found.");
    }

    res.send(product);
  } catch (error) {
    next(error);
  }
});

export default router;
