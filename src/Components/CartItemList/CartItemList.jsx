import { Link } from "react-router";
import CartItem from "../CartItem/CartItem";
import "./CartItemList.css";

const CartItemsList = ({ items, onRemove, total, handleConfirmCart }) => {
    if (!items || items.length === 0) {
        return (
            <div className="cart-empty">
                <p>🛒 Tu carrito está vacío</p>
                <Link className="back-to-shop" to="/">Volver al catálogo</Link>
            </div>
        );
    }

    return (
        <section className="cart-items-list">
            <ul className="cart-list">
                {items.map((item) => (
                    <CartItem key={item.id} item={item} onRemove={onRemove} />
                ))}
            </ul>
            <div className="cart-summary">
                <h3>Total: <span>${total.toFixed(2)}</span></h3>
                <button className="checkout-btn" onClick={handleConfirmCart}>
                    Confirmar compra
                </button>
            </div>
        </section>
    );
};

export default CartItemsList;
