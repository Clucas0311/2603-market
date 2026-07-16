import db from "#db/client";

export async function createOrder(order) {
  const sql = `
    INSERT INTO orders(date, note, user_id)
    VALUES($1, $2, $3)
    RETURNING *;
  `;

  const {
    rows: [newOrder],
  } = await db.query(sql, [order.date, order.note, order.user_id]);

  return newOrder;
}

export async function addProductToOrder(orderProduct) {
  const sql = `
    INSERT INTO orders_products(order_id, product_id, quantity)
    VALUES($1, $2, $3)
    RETURNING *;
  `;

  const {
    rows: [newOrderProduct],
  } = await db.query(sql, [
    orderProduct.order_id,
    orderProduct.product_id,
    orderProduct.quantity,
  ]);

  return newOrderProduct;
}

export async function getOrdersByUserId(userId) {
  const sql = `
    SELECT *
    FROM orders
    WHERE user_id = $1
    ORDER BY id;
  `;

  const { rows: orders } = await db.query(sql, [userId]);

  return orders;
}

export async function getOrderById(id) {
  const sql = `
    SELECT *
    FROM orders
    WHERE id = $1;
  `;

  const {
    rows: [order],
  } = await db.query(sql, [id]);

  return order;
}

export async function getProductsByOrderId(orderId) {
  const sql = `
    SELECT products.*
    FROM products
    JOIN orders_products
      ON products.id = orders_products.product_id
    WHERE orders_products.order_id = $1
    ORDER BY products.id;
  `;

  const { rows: products } = await db.query(sql, [orderId]);

  return products;
}
