import db from "#db/client";

export async function createOrder({ date, note, user_id }) {
  const sql = `
  INSERT INTO orders (date, note, user_id)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;
  const values = [date, note, user_id];
  const { rows } = await db.query(sql, values);
  return rows[0];
}

export async function createOrderedProduct({ order_id, product_id, quantity }) {
  const sql = `
    INSERT INTO orders_products
      (order_id, product_id, quantity)
    VALUES
      ($1, $2, $3)
    RETURNING *;
  `;

  const { rows } = await db.query(sql, [order_id, product_id, quantity]);

  return rows[0];
}

export async function getOrders() {
  const sql = `
  SELECT *
  FROM orders
  `;
  const { rows } = await db.query(sql);
  return rows; //returns all, not just first one
}

//get orders by id
export async function getOrdersById(orderId) {
  const sql = `
  SELECT *
  FROM orders
  WHERE id = $1
  `;
  const {
    rows: [order],
  } = await db.query(sql, [orderId]);
  return order;
}

//get orders by UserID
export async function getOrdersByUserId(userId) {
  const sql = `
    SELECT *
    FROM orders
    WHERE user_id = $1;
  `;

  const { rows } = await db.query(sql, [userId]);
  return rows;
}

//get products by id and order
//see examples from guided practices to JOIN
export async function getProductsByIdAndOrder(userId, orderId) {
  const sql = `
  SELECT DISTINCT products.*
  FROM products
   JOIN orders_products
    ON products.id = orders_products.product_id
    JOIN orders
    ON orders.id = orders_products.order_id
  WHERE orders.user_id = $1
  AND orders.id = $2
  `;
  const { rows } = await db.query(sql, [userId, orderId]);
  return rows;
}
