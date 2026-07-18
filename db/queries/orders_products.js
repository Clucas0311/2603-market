import db from "#db/client";

export async function createOrderedProduct({ order_id, product_id, quantity }) {
  const sql = `
  INSERT INTO orders_products
    (order_id, product_id, quantity)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;
  const values = [order_id, product_id, quantity];
  const { rows } = await db.query(sql, values);
  return rows[0];
}
