import express from "express";
const app = express();
export default app;
import morgan from "morgan";

import requireBody from "#middleware/requireBody";
import usersRouter from "#routes/users";
import productsRouter from "#routes/products";
import ordersRouter from "#routes/orders";
import orderedProductsRouter from "#routes/orders_products";
import getUserFromToken from "#middleware/getUserFromToken";

//LOGGER
//run this for every request
app.use((request, response, next) => {
  console.log(`${request.method} ${request.path}`);
  next(); // move our middleware
});

//Middleware will run all the time
app.use(morgan("dev"));

//BODY PARSER => need when doing POST request
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(getUserFromToken);

// Handles PostgreSQL errors
app.use((err, req, res, next) => {
  // Foreign key violation
  if (err.code === "23503") {
    return res.status(400).send(err.detail);
  }
  //Invalid type of Input
  if (err.code === "22P02") {
    return res.status(400).send(err.message);
  }

  //Invalid date/time format
  if (err.code === "22007") {
    return res.status(400).send(err.message);
  }

  //Date/Time out of range
  if (err.code === "22008") {
    return res.status(400).send(err.message);
  }

  next(err);
});

//Routes
app.use("/users", usersRouter);
app.use("/products", productsRouter);
app.use("/orders", ordersRouter);
app.use("/orders_products", orderedProductsRouter);

//ERROR HANDLING MIDDLEWARE
//should go immediately after ROUTES
app.use((error, request, response, next) => {
  console.error("There was an error:", error);
  response.status(500).send("Something went wrong!");
});
