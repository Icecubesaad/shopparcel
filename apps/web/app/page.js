'use client';
import {useEffect,useState} from 'react';
export default function Home(){
 const [products,setProducts]=useState([]),[message,setMessage]=useState('Loading catalog…');
 const api=process.env.NEXT_PUBLIC_API_URL||'http://localhost:4100';
 useEffect(()=>{fetch(api+'/api/products').then(r=>{if(!r.ok)throw Error('API unavailable');return r.json()}).then(rows=>{setProducts(rows);setMessage(rows.length?'':'No products yet. Add through the API.')}).catch(()=>setMessage('Catalog service is not reachable. Start the API and refresh.'))},[api]);
 return <main><header><span>SHOPPARCEL · DEMO STORE</span><h1>Thoughtful things,<br/>delivered simply.</h1><p>Browse a small synthetic catalog.</p></header><section><h2>Catalog</h2><p role="status">{message}</p><div className="grid">{products.map(p=><article key={p.id}><small>{p.sku}</small><h3>{p.name}</h3><p>{p.description}</p><b>${(p.price_cents/100).toFixed(2)}</b></article>)}</div></section></main>;
}
