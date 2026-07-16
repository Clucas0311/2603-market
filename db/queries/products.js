import db from "#db/client";

export async function createProduct(product) {
  const sql = `
    INSERT INTO products(title, description, price)
    VALUES($1, $2, $3)
    RETURNING *;
  `;

  const {
    rows: [newProduct],
  } = await db.query(sql, [product.title, product.description, product.price]);

  return newProduct;
}

export async function getProducts() {
  const sql = `
    SELECT *
    FROM products
    ORDER BY id;
  `;

  const { rows: products } = await db.query(sql);

  return products;
}

export async function getProductById(id) {
  const sql = `
    SELECT *
    FROM products
    WHERE id = $1;
  `;

  const {
    rows: [product],
  } = await db.query(sql, [id]);

  return product;
}

export async function getOrdersByProductAndUser(productId, userId) {
  const sql = `
    SELECT orders.*
    FROM orders
    JOIN orders_products
      ON orders.id = orders_products.order_id
    WHERE orders_products.product_id = $1
      AND orders.user_id = $2
    ORDER BY orders.id;
  `;

  const { rows: orders } = await db.query(sql, [productId, userId]);

  return orders;
}
