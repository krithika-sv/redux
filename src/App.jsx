import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './pages/Home'

import { Routes, Route } from 'react-router-dom'
import WishList from './pages/WishList'
import Cart from './pages/Cart'
import Header from './components/Header'
import Footer from './components/Footer'
import ViewProduct from './pages/ViewProduct'
import Pnf from './pages/Pnf'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wishList" element={<WishList />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/view/:id" element={<ViewProduct />} />
        <Route path='/*' element={<Pnf />} />


      </Routes>



    </>
  )
}

export default App
