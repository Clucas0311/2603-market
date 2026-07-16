import express from "express";
const app = express();
export default app;
import userRouter from "#routes/users";
import productRouter from "#routes/products";
import orderRouter from "#routes/orders";
import getUserFromToken from "#middleware/getUserFromToken";

app.use(express.json());
app.use(getUserFromToken);

app.use("/users", userRouter);
app.use("/products", productRouter);
app.use("/orders", orderRouter);

app.use((err, req, res, next) => {
  if (err.code === "22P02") {
    return res.status(400).send(err.message);
  }

  if (err.code === "23505") {
    return res.status(400).send(err.message);
  }

  if (err.code === "23503") {
    return res.status(400).send(err.message);
  }

  next(err);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong.");
});
