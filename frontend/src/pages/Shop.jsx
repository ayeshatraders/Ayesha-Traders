import React, {useEffect, useState} from 'react'
import axios from 'axios'
export default function Shop(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ axios.get('http://localhost:5000/api/products').then(r=>setProducts(r.data)).catch(()=>{}); },[]);
  return (<div>
    <h2>Shop</h2>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:12}}>
      {products.map(p=> (
        <div key={p._id} style={{border:'1px solid #ddd',padding:12}}>
          <h3>{p.title}</h3>
          <p>Rs {p.price}</p>
          <p>Stock: {p.stock}</p>
        </div>
      ))}
    </div>
  </div>)
}
