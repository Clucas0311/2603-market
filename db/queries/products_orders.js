import db from "#db/client";

export async function getOrdersByProductId(productId, userId) {
  const sql = `
    SELECT orders.*
    FROM orders
    JOIN orders_products
    ON orders_products.order_id = orders.id
    WHERE orders_products.product_id = $1
    AND orders.user_id = $2`;

  const { rows: orders } = await db.query(sql, [productId, userId]);
  return orders;
}

export async function addProductToOrder(orderId, productId, quantity) {
  const sql = `
  INSERT INTO orders_products
  (order_id, product_id, quantity)
  VALUES
  ($1, $2, $3)
  RETURNING *
  `;
  const {
    rows: [orderProduct],
  } = await db.query(sql, [orderId, productId, quantity]);
  return orderProduct;
}

export async function getProductsInOrder(orderId, userId) {
  const sql = `
  SELECT products.*
  FROM orders_products
  JOIN products
  ON orders_products.product_id = products.id
  JOIN orders
  ON orders_products.order_id = orders.id
  WHERE orders_products.order_id = $1
  AND orders.user_id = $2`;

  const { rows: products } = await db.query(sql, [orderId, userId]);
  return products;
}
