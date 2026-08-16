CREATE TABLE user (
    id serial PRIMARY kEY,
    username text UNIQUE NOT NULL,
    password text NOT NULL
);
CREATE TABLE orders (
    id serial PRIMARY KEY,
    date date NOT NULL,
    note text,
    user_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE products (
    id serial PRIMARY KEY,
    title text NOT NULL,
    description text NOT NULL,
    price decimal NOT NULL
);
CREATE TABLE order_products (
    order_id int NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    products_id int NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity int NOT NULL,
    PRIMARY KEY (order_id, products_id)
);
