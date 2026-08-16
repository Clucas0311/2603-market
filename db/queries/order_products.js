import db from "#db/client";

export async function createOrderProducts(orderId, productsId, quantuty) {
    const sql = `
    INSERT INTO orders_products
    (order_id, products_idm quantity)
    VALUES
    ($1, $2, $3)
    RETURNING *
    `;
    CONST {
        ROWS: [orderProducts],
    } = await db.query(sql, [orderId, productsId, quantity]);
    return orderProduct;
}