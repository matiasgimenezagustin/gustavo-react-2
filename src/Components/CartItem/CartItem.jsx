import React from "react";
import "./CartItem.css";

const CartItem = ({ item, onRemove }) => {
    return (
        <li className="cart-item">
            <img src={item.image} alt={item.name} className="cart-item-image" />
            <div className="cart-item-info">
                <h3 className="cart-item-name">{item.name}</h3>
                <span className="cart-item-price">Precio: ${item.price}</span>
                <span className="cart-item-qty">Cantidad: {item.quantity}</span>
                <span className="cart-item-subtotal">
                    Subtotal: ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
                </span>
                <button
                    onClick={() => onRemove(item.id)}
                    className="remove-btn"
                >
                    Eliminar
                </button>
            </div>
        </li>
    );
};

export default CartItem;
