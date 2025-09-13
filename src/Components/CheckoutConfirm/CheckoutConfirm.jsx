import React from "react";
import "./CheckoutConfirm.css";
import { Link } from "react-router";

const CheckoutConfirm = ({ order_id }) => {
    return (
        <div className="checkout-confirm">
            <div className="checkout-card">
                <h2 className="checkout-title">🎉 ¡Gracias por tu compra!</h2>
                <p className="checkout-text">
                    Tu pedido ha sido procesado con éxito.
                </p>
                <p className="checkout-id">
                    ID de compra: <span>{order_id}</span>
                </p>
                <Link to="/" className="add-to-cart-btn"> Volver al inicio</Link>
            </div>
        </div>
    );
};

export default CheckoutConfirm;
