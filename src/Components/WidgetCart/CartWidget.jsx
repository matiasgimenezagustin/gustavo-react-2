import React from 'react'
import { NavLink } from 'react-router'
import Icons from '../../assets/Icons'

const CartWidget = ({quantity = 0}) => {
    return (
        <NavLink to="/cart" className="navbar-nav-item">
            <Icons.CiShoppingCart className="navbar-nav-icon" />
            <span className="navbar-nav-quantity">{quantity}</span>
        </NavLink>
    )
}

export default CartWidget