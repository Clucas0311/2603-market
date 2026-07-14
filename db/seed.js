import db from "#db/client";
import { createUser } from "#db/queries/users";
import { createOrder } from "#db/queries/orders";
import { createProduct } from "#db/queries/products";
import { createOrdersProducts } from "#db/queries/orders_products";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const user = await createUser("User1", "pass1");
  const order = await createOrder("2026-06-27", "Order 1", user.id);
  for (let i = 1; i <= 10; i++) {
    await createProduct("Product" + i, "description" + i, 5.99);
  }
  for (let i = 1; i <= 5; i++) {
    await createOrdersProducts(order.id, i, i);
  }
}
