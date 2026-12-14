const express=require('express');
const {validProduct}=require('@shopparcel/shared');
function createApp(pool){
 const app=express();app.use(express.json({limit:'32kb'}));
 const origins=new Set((process.env.ALLOWED_ORIGINS||'http://localhost:3000').split(',').map(value=>value.trim()));
 app.use((req,res,next)=>{const origin=req.get('Origin');if(origin&&origins.has(origin))res.set('Access-Control-Allow-Origin',origin);res.set('Vary','Origin');res.set('Access-Control-Allow-Methods','GET,POST,PUT,DELETE,OPTIONS');res.set('Access-Control-Allow-Headers','Content-Type');if(req.method==='OPTIONS')return res.sendStatus(204);next()});
 app.get('/health',async(_q,s)=>{try{await pool.query('SELECT 1');s.json({status:'ok',database:'postgres'})}catch{s.status(503).json({status:'unavailable'})}});
 app.get('/api/products',async(_q,s)=>s.json((await pool.query('SELECT * FROM products ORDER BY id')).rows));
 app.post('/api/products',async(q,s)=>{const x=q.body;if(!validProduct(x)||typeof x.sku!=='string'||!x.sku.trim())return s.status(400).json({error:'invalid product'});const r=await pool.query('INSERT INTO products(sku,name,description,price_cents) VALUES($1,$2,$3,$4) RETURNING *',[x.sku.trim(),x.name.trim(),String(x.description||''),x.price_cents]);s.status(201).json(r.rows[0])});
 app.get('/api/products/:id',async(q,s)=>{const r=await pool.query('SELECT * FROM products WHERE id=$1',[q.params.id]);if(!r.rowCount)return s.status(404).json({error:'Product not found'});s.json(r.rows[0])});
 app.put('/api/products/:id',async(q,s)=>{const x=q.body;if(!validProduct(x)||typeof x.sku!=='string'||!x.sku.trim())return s.status(400).json({error:'invalid product'});const r=await pool.query('UPDATE products SET sku=$1,name=$2,description=$3,price_cents=$4 WHERE id=$5 RETURNING *',[x.sku.trim(),x.name.trim(),String(x.description||''),x.price_cents,q.params.id]);if(!r.rowCount)return s.status(404).json({error:'Product not found'});s.json(r.rows[0])});
 app.delete('/api/products/:id',async(q,s)=>{const r=await pool.query('DELETE FROM products WHERE id=$1',[q.params.id]);if(!r.rowCount)return s.status(404).json({error:'Product not found'});s.status(204).end()});
 app.post('/api/carts',async(_q,s)=>s.status(201).json((await pool.query("INSERT INTO carts(status) VALUES($1) RETURNING *",['open'])).rows[0]));
 app.get('/api/carts/:id',async(q,s)=>{const r=await pool.query('SELECT * FROM carts WHERE id=$1',[q.params.id]);if(!r.rowCount)return s.status(404).json({error:'Cart not found'});s.json(r.rows[0])});
 app.put('/api/carts/:id',async(q,s)=>{const status=q.body&&q.body.status;if(status!=='open'&&status!=='checked_out')return s.status(400).json({error:'invalid status'});const r=await pool.query('UPDATE carts SET status=$1 WHERE id=$2 RETURNING *',[status,q.params.id]);if(!r.rowCount)return s.status(404).json({error:'Cart not found'});s.json(r.rows[0])});
 app.delete('/api/carts/:id',async(q,s)=>{const r=await pool.query("DELETE FROM carts WHERE id=$1 AND status='open'",[q.params.id]);if(!r.rowCount)return s.status(404).json({error:'Open cart not found'});s.status(204).end()});
 app.post('/api/orders',async(q,s)=>{
  const id=q.body&&q.body.cart_id,productId=q.body&&q.body.product_id,quantity=q.body&&q.body.quantity;
  if(!Number.isInteger(Number(id))||!Number.isInteger(Number(productId))||!Number.isInteger(quantity)||quantity<1||quantity>99)return s.status(400).json({error:'cart_id, product_id and quantity 1-99 required'});
  const c=await pool.query("SELECT id FROM carts WHERE id=$1 AND status='open'",[id]);if(!c.rowCount)return s.status(404).json({error:'Open cart not found'});
  const p=await pool.query('SELECT price_cents FROM products WHERE id=$1',[productId]);if(!p.rowCount)return s.status(404).json({error:'Product not found'});
  const total=p.rows[0].price_cents*quantity;
  const r=await pool.query('INSERT INTO orders(cart_id,total_cents) VALUES($1,$2) RETURNING *',[id,total]);
  await pool.query("UPDATE carts SET status='checked_out' WHERE id=$1",[id]);s.status(201).json(r.rows[0]);
 });
 app.get('/api/orders',async(_q,s)=>s.json((await pool.query('SELECT * FROM orders ORDER BY id')).rows));
 app.get('/api/orders/:id',async(q,s)=>{const r=await pool.query('SELECT * FROM orders WHERE id=$1',[q.params.id]);if(!r.rowCount)return s.status(404).json({error:'Order not found'});s.json(r.rows[0])});
 app.put('/api/orders/:id',async(q,s)=>{const total=Number(q.body&&q.body.total_cents);if(!Number.isInteger(total)||total<0)return s.status(400).json({error:'non-negative total_cents required'});const r=await pool.query('UPDATE orders SET total_cents=$1 WHERE id=$2 RETURNING *',[total,q.params.id]);if(!r.rowCount)return s.status(404).json({error:'Order not found'});s.json(r.rows[0])});
 app.delete('/api/orders/:id',async(q,s)=>{const r=await pool.query('DELETE FROM orders WHERE id=$1',[q.params.id]);if(!r.rowCount)return s.status(404).json({error:'Order not found'});s.status(204).end()});
 return app;
}
module.exports={createApp};
