import React from "react"
import Navbar from "../../Components/Navbar/Navbar"
import ItemDetailContainer from "../../Components/ItemDetailContainer/ItemDetailContainer"
import "./ProductDetailScreen.css"

const ProductDetailScreen = () => {
    return (
        <>
            <Navbar />
            <main>
                <ItemDetailContainer />
            </main>
        </>
    )
}

export default ProductDetailScreen
