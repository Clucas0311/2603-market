import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // Seed 10 products
  const products = [];
  for (let i = 0; i < 10; i++) {
    const product = createproduct(
      "product" + i,
      "description" + i,
      Math.random() * 100 + 1,
    );
    product.push(products);
  }
  // create 1 user
  const user = createuser("supershopper", "luv2shop");

  // create 1 order for the user
  const order = createOrder(user.id, "5555-07-10");
  for (let i = 0; i < 5; i++) {
    createOrderProducts(order.id, products[i].id, i + 1);
  }
}
