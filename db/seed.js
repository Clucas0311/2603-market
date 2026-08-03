import db from "#db/client";
import bcrypt from "bcrypt";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const hashedPassword = await bcrypt.hash("getexcited123", 10);
  const {
    rows: [user],
  } = await db.query(
    `
    INSERT INTO users (username, password)
    VALUES ($1, $2)
    RETURNING *;`,
    ["senkudrstone", hashedPassword],
  );

  const { rows: products } = await db.query(`
    INSERT INTO products(title, description, price)
    VALUES
    ('Coffee', 'I cannot program without it', 7.50),
    ('Kitty Kibble', 'Baby bug needs to eat', 16.75),
    ('Nail polish', 'gotta slay, queen', 3.50),
    ('Chocolate Chips', 'yummy snacky', 6.35),
    ('Vanilla Creamer', 'I would have a stomach ulcer if I did not use it', 5.99),
    ('KPop Demon Hunter Stickers', 'motivation. enough said', 2.50),
    ('Candles', 'yummy', 8.00),
    ('Gatorade', 'gotta hydrate', 10.00),
    ('Birdseed', 'parakeets need their sustinence', 19.75),
    ('Lighter', 'I cannot drink the candle if its solid', 2.45)
    RETURNING *;`);
  const {
    rows: [order],
  } = await db.query(
    `
      INSERT INTO orders(date, note, user_id)
      VALUES ($1, $2, $3)
      RETURNING *;`,
    ["2026-07-20", "my first order", user.id],
  );

  await db.query(
    `
  INSERT INTO orders_products (order_id, product_id, quantity)
  VALUES
  ($1, $2, $3),
  ($1, $4, $5),
  ($1, $6, $7),
  ($1, $8, $9),
  ($1, $10, $11)
  `,
    [
      order.id,
      products[0].id,
      2,
      products[1].id,
      1,
      products[2].id,
      5,
      products[3].id,
      2,
      products[4].id,
      3,
    ],
  );
}
