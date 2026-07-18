import db from "#db/client";

export async function createProduct({ title, description, price }) {
  const sql = `
  INSERT INTO products (title, description, price)
  VALUES ($1, $2, $3)
  RETURNING *
  `;
  const values = [title, description, price];
  const { rows } = await db.query(sql, values);
  return rows[0];
}

export async function getProducts() {
  const sql = `
  SELECT *
  FROM products
  `;
  const { rows } = await db.query(sql);
  return rows; //returns all, not just first one
}

//products by id
export async function getProductById(id) {
  const sql = `
  SELECT *
  FROM products
  WHERE id = $1
  `;
  const {
    rows: [product],
  } = await db.query(sql, [id]);
  return product;
}

//orders by id and product
//join the two tables =>see example in guided practices
export async function getOrdersByIdAndProduct(userId, productId) {
  const sql = `
  SELECT DISTINCT orders.*
  FROM orders
   JOIN orders_products
    ON orders.id = orders_products.order_id
  WHERE order.user_id = $1
  AND orders_products.product_id = $2
  `;
  const { rows } = await db.query(sql, [userId, productId]);
  return rows;
}
