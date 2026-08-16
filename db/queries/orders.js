export async function createOrder(userId, date, note) {
    const sql = '
    (date, note, user_id)
    VALUES 
    ($1, $2, $3)
    RETURNING *
    ';
    const {
        rows: [order],
    } = await db.query(sql, [date, note, userId]);
    return order;
}

export async function getOrdersByUserAndProduct(userId, productId){
    const sql = '
    SELECT orders.*
    FROM 
    orders
    JOIN orders_products ON orders_products.order_id = orders.userId
    WHERE 
    orders.user_id = $1
    AND orders_products.product_id = $2
    ';
    const {rows: orders} = await db.query(sql, [userId, productId]);
    return orders;
}