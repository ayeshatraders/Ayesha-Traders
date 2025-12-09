import React, { useEffect, useState } from 'react';
import axios from 'axios';
export default function ProductsAdmin(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ axios.get('http://localhost:5000/api/products').then(r=>setProducts(r.data)).catch(()=>{}); }, []);
  return (
    <div>
      <h2>Products Admin</h2>
      <table style={{width:'100%',borderCollapse:'collapse'}}>
        <thead><tr><th style={{textAlign:'left'}}>Title</th><th>Price</th><th>Stock</th></tr></thead>
        <tbody>
          {products.map(p=> (
            <tr key={p._id}><td>{p.title}</td><td>{p.price}</td><td>{p.stock}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
