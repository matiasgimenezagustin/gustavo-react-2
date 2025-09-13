
import { Link } from "react-router"
import "./Item.css"

const Item = ({ id, name, image, price}) => {
    return (
        <Link to={`/item/${id}`} className="item-card-link">
            <div className="item-card">
                <img src={image} alt={name} className="item-image" />
                <div className="item-content">
                    <h2 className="item-title">{name}</h2>
                    <div className="price-container">${price}</div>
                    <button className="add-to-cart-btn">Agregar al carrito</button>
                </div>
            </div>
        </Link>
    )
}

export default Item

