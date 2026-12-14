const statements=[
"CREATE TABLE IF NOT EXISTS products(id SERIAL PRIMARY KEY,sku TEXT UNIQUE NOT NULL,name TEXT NOT NULL,description TEXT NOT NULL DEFAULT '',price_cents INTEGER NOT NULL CHECK(price_cents>0))",
"CREATE TABLE IF NOT EXISTS carts(id SERIAL PRIMARY KEY,status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','checked_out')))",
"CREATE TABLE IF NOT EXISTS cart_items(id SERIAL PRIMARY KEY,cart_id INTEGER NOT NULL REFERENCES carts(id) ON DELETE CASCADE,product_id INTEGER NOT NULL REFERENCES products(id),quantity INTEGER NOT NULL CHECK(quantity>0),UNIQUE(cart_id,product_id))",
"CREATE TABLE IF NOT EXISTS orders(id SERIAL PRIMARY KEY,cart_id INTEGER NOT NULL REFERENCES carts(id),total_cents INTEGER NOT NULL CHECK(total_cents>=0),created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())"];
async function initialize(pool){for(const sql of statements)await pool.query(sql)}
module.exports={initialize};
