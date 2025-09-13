import React, { createContext, useState, useContext, useEffect, useCallback, useMemo } from "react";
import { getFullCartFromDB } from "../services/productFirestoreService";
import { confirmCheckout } from "../services/checkoutsFirestoreService";

const CartContext = createContext({
    cart: [],
    addProductToCart: () => {},
    removeProductFromCart: () => {},
    clearCart: () => {},
    getQuantity: () => {},
    getQuantityById: () => {},
    setProductQuantity: () => {},
    getFullCart: async () => {},
    calculateTotal: () => {},
    handleConfirmCheckout: async ( user_info ) => {},
});

const LOCAL_STORAGE_KEY = "cart";

const CartContextProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    useEffect(() => {
        const storedCart = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (storedCart) {
            try {
                setCart(JSON.parse(storedCart));
            } catch (e) {
                setCart([]);
            }
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cart));
    }, [cart]);

    const addProductToCart = useCallback((product_id, quantity = 1) => {
        setCart((prevCart) => {
            const existingProduct = prevCart.find((item) => item.product_id === product_id);
            if (existingProduct) {
                return prevCart.map((item) =>
                    item.product_id === product_id ? { ...item, quantity: item.quantity + quantity } : item
                );
            } else {
                return [...prevCart, { product_id, quantity }];
            }
        });
    }, []);

    const setProductQuantity = useCallback((product_id, quantity) => {
        setCart((prevCart) => {
            if (quantity <= 0) {
                return prevCart.filter((item) => item.product_id !== product_id);
            }
            const exists = prevCart.find((item) => item.product_id === product_id);
            if (exists) {
                return prevCart.map((item) =>
                    item.product_id === product_id ? { ...item, quantity } : item
                );
            } else {
                return [...prevCart, { product_id, quantity }];
            }
        });
    }, []);

    const removeProductFromCart = useCallback((product_id) => {
        setCart((prevCart) => prevCart.filter((item) => item.product_id !== product_id));
    }, []);

    const clearCart = useCallback(() => {
        setCart([]);
    }, []);

    const getQuantity = useCallback(() => {
        return cart.reduce((acc, item) => acc + item.quantity, 0);
    }, [cart]);

    const getQuantityById = useCallback((product_id) => {
        const item = cart.find((item) => item.product_id === product_id);
        return item ? item.quantity : 0;
    }, [cart]);

    const getFullCart = useCallback(async () => {
        return await getFullCartFromDB(cart);
    }, [cart]);

    const calculateTotal = useCallback(() => {
        return cart.reduce(
            (acc, item) => {
                return acc + (Number(item.price) || 0) * (Number(item.quantity) || 0)
            }, 0);
    }, [cart]);

    const handleConfirmCheckout = async (user_info) => {
        const order_id = await confirmCheckout(
            cart,
            calculateTotal(),
            user_info.name,
            user_info.phone,
            user_info.email
        )
        clearCart()
        return order_id
    }

    const value = useMemo(() => ({
        cart,
        addProductToCart,
        removeProductFromCart,
        clearCart,
        getQuantity,
        getFullCart,
        getQuantityById,
        setProductQuantity,
        calculateTotal,
        handleConfirmCheckout
    }), [
        cart, 
        addProductToCart, 
        removeProductFromCart, 
        clearCart, getQuantity, 
        getFullCart, 
        getQuantityById, 
        setProductQuantity, 
        calculateTotal,
        handleConfirmCheckout
    ]);

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCartContext = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCartContext must be used within a CartProvider");
    return context;
};

export default CartContextProvider;
