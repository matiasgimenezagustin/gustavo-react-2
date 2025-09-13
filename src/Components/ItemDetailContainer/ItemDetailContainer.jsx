import React, { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router"
import ItemDetail from "../ItemDetail/ItemDetail"
import { getProductById } from "../../services/productFirestoreService"
import { useCartContext } from "../../Context/CartContext"
import LoaderSpinner from "../LoaderSpinner/LoaderSpinner"

const ItemDetailContainer = () => {
    const { setProductQuantity, getQuantityById, removeProductFromCart } = useCartContext()
    const { id } = useParams()
    const navigate = useNavigate()
    const [item, setItem] = useState(null)
    const [quantity_selected, setQuantitySelected] = useState(1)
    const [showCounter, setShowCounter] = useState(false)

    useEffect(() => {
        const load = async () => {
            const product = await getProductById(id)
            if (product) {
                setItem(product)
                const current = getQuantityById(id)
                if (current > 0) {
                    setQuantitySelected(current)
                    setShowCounter(true)
                } else {
                    setQuantitySelected(1)
                    setShowCounter(false)
                }
            } else {
                navigate("/catalog")
            }
        }
        load()
    }, [id, navigate, getQuantityById])

    const handleAddClick = () => {
        if (!item) return
        setQuantitySelected(1)
        setShowCounter(true)
        setProductQuantity(item.id, 1)
    }

    useEffect(() => {
        if (!item) return
        if (!showCounter) return
        if (quantity_selected > 0) {
            setProductQuantity(item.id, quantity_selected)
        } else {
            removeProductFromCart(item.id)
            setShowCounter(false)
            setQuantitySelected(1)
        }
    }, [quantity_selected, item, showCounter, setProductQuantity, removeProductFromCart])

    return (
        <>
            {item ? (
                <ItemDetail
                    item={item}
                    quantity_selected={quantity_selected}
                    setQuantitySelected={setQuantitySelected}
                    showCounter={showCounter}
                    handleAddClick={handleAddClick}
                />
            ) : (
                <LoaderSpinner />
            )}
        </>
    )
}

export default ItemDetailContainer
