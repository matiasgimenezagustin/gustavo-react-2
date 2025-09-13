import React from "react"
import "./global.css"
import { Routes, Route } from "react-router"

import HomeScreen from "./Screens/Home/HomeScreen"
import ProductDetailScreen from "./Screens/Product/ProductDetailScreen"
import CartScreen from "./Screens/Cart/CartScreen"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/catalog" element={<HomeScreen />} />
        <Route path="/*" element={<HomeScreen />} />
        <Route path="/category/:category" element={<HomeScreen />} />
        <Route path="/item/:id" element={<ProductDetailScreen />} />
        <Route path="/cart" element={<CartScreen />} />
      </Routes>
    </>
  )
}

export default App
