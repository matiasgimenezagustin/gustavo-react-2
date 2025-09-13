import React, { useState } from 'react'
import CartListContainer from '../CartListContainer/CartListContainer'
import './Cart.css'

const Cart = () => {

    
    return (
        <div className='cart-container'>
            <h1>Carrito de compras</h1>
            <CartListContainer/>
        </div>
    )
}

export default Cart