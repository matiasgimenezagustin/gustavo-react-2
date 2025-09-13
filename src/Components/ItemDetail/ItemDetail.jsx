import React from "react"
import { useNavigate } from "react-router"
import "./ItemDetail.css"
import Icons from "../../assets/Icons"
import ItemCount from "../ItemCount/ItemCount"

const ItemDetail = ({ item, quantity_selected, setQuantitySelected, showCounter, handleAddClick }) => {
    const navigate = useNavigate()
    return (
        <div className="item-detail-page">
            <button className="item-detail-back-btn" onClick={() => navigate(-1)}>
                <Icons.IoIosArrowRoundBack className="item-detail-back-icon" />
            </button>
            <div className="item-detail-content">
                <div className="item-detail-image-section">
                    <img src={item.image} alt={item.name} className="item-detail-image" />
                </div>
                <div className="item-detail-info-section">
                    <h1 className="item-detail-title">{item.name}</h1>
                    <p className="item-detail-category">Categoría: {item.category}</p>
                    <div className="item-detail-price">${item.price}</div>
                    {showCounter ? (
                        <ItemCount min={0} max={item.stock} count_state={quantity_selected} setQuantitySelected={setQuantitySelected} />
                    ) : (
                        <button className="add-to-cart-btn" onClick={handleAddClick}>
                            Agregar al carrito
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ItemDetail
