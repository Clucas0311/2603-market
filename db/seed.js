//seed = create dummy data

import db from "#db/client";
import { faker } from "@faker-js/faker";

import { createUser } from "#db/queries/users";
import { createProduct } from "#db/queries/products";
import { createOrder } from "#db/queries/orders";
import { createOrderedProduct } from "#db/queries/orders_products";

async function seed() {
  console.log("🌱 Seeding Database");
  await db.connect();

  await db.query(`
  TRUNCATE users, products, orders, orders_products
  RESTART IDENTITY CASCADE;
`);

  // TODO
  //1 User
  const user = await createUser({
    username: faker.internet.username(),
    password: faker.internet.password(),
  });

  //Products
  const products = [];
  for (let i = 0; i < 10; i++) {
    const product = await createProduct({
      title: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: faker.commerce.price({ min: 1, max: 100 }),
    });
    products.push(product);
  }

  //1 Order
  const order = await createOrder({
    date: faker.date.recent(),
    note: faker.lorem.sentence(),
    user_id: user.id,
  });

  //5 distinct products = orders_products
  for (let i = 0; i < 5; i++) {
    await createOrderedProduct({
      order_id: order.id,
      product_id: products[i].id,
      quantity: 1,
    });
  }
  await db.end();
  console.log("🌱 Database seeded.");
}
await seed();
