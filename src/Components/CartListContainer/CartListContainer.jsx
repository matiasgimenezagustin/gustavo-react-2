import React, { useEffect, useRef, useState } from "react"
import { useCartContext } from "../../Context/CartContext"
import CartItemsList from "../CartItemList/CartItemList"
import CheckoutForm from "../CheckoutForm/CheckoutForm"
import { useForm } from "react-hook-form"
import { toast, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { useNavigate } from "react-router"
import LoaderSpinner from "../LoaderSpinner/LoaderSpinner"
import CheckoutConfirm from "../CheckoutConfirm/CheckoutConfirm"

const CartListContainer = () => {
    const { cart, getFullCart, removeProductFromCart, handleConfirmCheckout } = useCartContext()
    const [loading, setLoading] = useState(true)
    const [full_cart, setFullCart] = useState([])
    const [confirm_cart, setConfirmCart] = useState(false)
    const [order_id, setOrderId] = useState(null)
    const redirectTimeout = useRef(null)
    const navigate = useNavigate()

    const { register, handleSubmit, formState: { 
        errors, 
        isValid, 
        isSubmitting 
    } } = useForm({
        mode: 'onTouched',
        defaultValues: { name: '', email: '', phone: '' }
    })

    const onSubmit = async (user_info) => {
        try {
            setLoading(true)
            const order_id_generated = await handleConfirmCheckout(user_info)
            setOrderId(order_id_generated)
            toast.success("Compra confirmada. Te llevamos a la home en 5m.")

            redirectTimeout.current = setTimeout(() => {
                navigate("/")
            }, 300000)
        } catch (err) {
            console.error("Error confirmando compra:", err)
            toast.error("No se pudo confirmar la compra. Intenta de nuevo.")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        return () => {
            if (redirectTimeout.current) {
                clearTimeout(redirectTimeout.current)
            }
        }
    }, [])

    const handleConfirmCart = () => {
        setConfirmCart(true)
    }



    const loadFullCart = async () => {
        setLoading(true)
        const res = await getFullCart()
        setFullCart(Array.isArray(res) ? res.filter(Boolean) : [])
        setLoading(false)
    }

    const calculateTotal = () => {
        return full_cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
    }

    useEffect(() => {
        loadFullCart()
    }, [cart])

    return (
        <>
            <ToastContainer 
                position="top-right" 
                autoClose={300000} 
                hideProgressBar={false} 
                newestOnTop={false} 
                closeOnClick 
                rtl={false} 
                pauseOnFocusLoss 
                draggable 
                pauseOnHover 
            />
            {
                loading
                    ? <LoaderSpinner />
                    : (
                        confirm_cart
                            ? (
                                (
                                    order_id 
                                    ? <CheckoutConfirm order_id={order_id} />
                                    : <CheckoutForm 
                                        register={register}
                                        handleSubmit={handleSubmit}
                                        onSubmit={onSubmit}
                                        errors={errors}
                                        isValid={isValid}
                                        isSubmitting={isSubmitting}
                                    />
                                )
                            )
                            : <CartItemsList
                                items={full_cart}
                                onRemove={removeProductFromCart}
                                total={calculateTotal()}
                                confirm_cart={confirm_cart}
                                handleConfirmCart={handleConfirmCart}
                            />
                    )
            }
        </>
    )
}

export default CartListContainer
