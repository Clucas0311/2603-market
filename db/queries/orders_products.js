import db from "#db/client";

export async function createOrdersProducts(orderId, productId, quantity) {
  const sql = `
        INSERT INTO orders_products
            (order_id, product_id, quantity)
        VALUES 
            ($1, $2, $3)
        RETURNING *
    `;
  const {
    rows: [ordersProducts],
  } = await db.query(sql, [orderId, productId, quantity]);
  return ordersProducts;
}

export async function changeQuantityToOrder(orderId, productId, quantity) {
  const sql = `
  INSERT INTO orders_products
      (order_id, product_id, quantity)
    VALUES
      ($1, $2, $3)
    ON CONFLICT (order_id, product_id)
    DO UPDATE SET quantity = $3
    RETURNING *  
`;

  const {
    rows: [orderProduct],
  } = await db.query(sql, [orderId, productId, quantity]);
  return orderProduct;
}
