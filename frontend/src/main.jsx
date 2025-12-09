import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import AdminProducts from './pages/Admin/ProductsAdmin'
import './styles.css'

function App(){ return (
  <BrowserRouter>
    <header style={{padding:12, borderBottom:'1px solid #eee'}}>
      <Link to='/' style={{marginRight:12}}>Home</Link>
      <Link to='/shop' style={{marginRight:12}}>Shop</Link>
      <Link to='/admin/products'>Admin</Link>
    </header>
    <main style={{padding:20}}>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/shop' element={<Shop/>} />
        <Route path='/admin/products' element={<AdminProducts/>} />
      </Routes>
    </main>
  </BrowserRouter>
)}

createRoot(document.getElementById('root')).render(<App/>);
