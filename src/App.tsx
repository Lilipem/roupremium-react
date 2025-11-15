import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Header } from './components/header'
import { Home } from './pages/home'
import { Shop } from './pages/shop'
import { ProductDetail } from './pages/product-detail'
import { Cart } from './pages/cart'
import { Login } from './pages/login'
import { Register } from './pages/register'
import { Checkout } from './pages/checkout'
import { Search } from './pages/search'
import { AdminDashboard } from './pages/admin-dashboard'

export default function App() {
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const cart = localStorage.getItem('cart')
    if (cart) {
      const items = JSON.parse(cart)
      setCartCount(items.length)
    }
  }, [])

  const updateCartCount = () => {
    const cart = localStorage.getItem('cart')
    if (cart) {
      const items = JSON.parse(cart)
      setCartCount(items.length)
    } else {
      setCartCount(0)
    }
  }

  return (
    <Router>
      <Header cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home onCartUpdate={updateCartCount} />} />
        <Route path="/shop" element={<Shop onCartUpdate={updateCartCount} />} />
        <Route path="/search" element={<Search onCartUpdate={updateCartCount} />} />
        <Route path="/product/:id" element={<ProductDetail onCartUpdate={updateCartCount} />} />
        <Route path="/cart" element={<Cart onCartUpdate={updateCartCount} />} />
        <Route path="/checkout" element={<Checkout onCartUpdate={updateCartCount} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Router>
  )
}
