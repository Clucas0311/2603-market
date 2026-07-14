import express from "express";
const router = express.Router();
export default router;

import { createOrder } from "#db/queries/orders";
import requireUser from "#middleware/requireUser";

// router.post("/", async (req, res) => {
//     const {date, note, userId} = req.body;
//     const order = await createOrder()
// });
