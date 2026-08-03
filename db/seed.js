import bcrypt from "bcrypt";
import db from "#db/client";

await db.connect();
await seed();
await db.end();

console.log("🌱 Database seeded.");

async function seed() {
  const password = await bcrypt.hash("password", 10);

  const {
    rows: [user],
  } = await db.query(
    `
      INSERT INTO users (username, password)
      VALUES ($1, $2)
      RETURNING *
    `,
    ["marketuser", password],
  );

  const products = [
    {
      title: "Pack of Pokémon Cards",
      description: "A sealed booster pack of Pokémon trading cards.",
      price: 5.99,
    },
    {
      title: "Red Bull",
      description: "An 8.4 oz can of Red Bull energy drink.",
      price: 2.99,
    },
    {
      title: "Coffee",
      description: "A freshly brewed cup of coffee.",
      price: 3.49,
    },
    {
      title: "Donut Lamp",
      description: "A decorative lamp shaped like a frosted donut.",
      price: 24.99,
    },
    {
      title: "Rainbow Rug",
      description: "A colorful rainbow-shaped accent rug.",
      price: 39.99,
    },
    {
      title: "Noosa Lemon Yogurt",
      description: "A creamy lemon-flavored Noosa yogurt.",
      price: 2.49,
    },
    {
      title: "Dr Pepper",
      description: "An emotional support Dr Pepper",
      price: 2.79,
    },
    {
      title: "Pepperoni and Pineapple Pizza",
      description: "A large pizza topped with pepperoni and pineapple.",
      price: 18.99,
    },
    {
      title: "Chipotle Gift Card",
      description: "A $25 Chipotle gift card.",
      price: 25.0,
    },
    {
      title: "Rick Astley",
      description:
        "One (1) Rick Astley. Guaranteed to never let you down, or give you up.",
      price: 999999.99,
    },
  ];

  const createdProducts = [];

  for (const product of products) {
    const {
      rows: [createdProduct],
    } = await db.query(
      `
        INSERT INTO products (title, description, price)
        VALUES ($1, $2, $3)
        RETURNING *
      `,
      [product.title, product.description, product.price],
    );

    createdProducts.push(createdProduct);
  }

  const {
    rows: [order],
  } = await db.query(
    `
      INSERT INTO orders (date, note, user_id)
      VALUES ($1, $2, $3)
      RETURNING *
    `,
    ["2026-07-16", "Seeded order", user.id],
  );

  for (let index = 0; index < 5; index++) {
    await db.query(
      `
        INSERT INTO orders_products (order_id, product_id, quantity)
        VALUES ($1, $2, $3)
      `,
      [order.id, createdProducts[index].id, index + 1],
    );
  }
}
