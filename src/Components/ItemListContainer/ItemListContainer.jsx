import ItemList from "../ItemList/ItemList"
import items from "../../data/itemsData"
import { useEffect, useState } from "react"
import { getProductsByCategory } from "../../services/productFirestoreService"


const ItemListContainer = ({ welcomeMessage, category }) => {
    const [itemsList, setItemsList] = useState([])
    const [loading, setLoading] = useState(true)
    const getItemsByCategory = async (category) => {
        const products = await getProductsByCategory(category)
        return products
    }

    async function loadItemsFiltered(){
        const res = await getItemsByCategory(category)
        setItemsList(res)
        setLoading(false)
    }

    useEffect(() => {
        loadItemsFiltered()
    }, [category])

    return (
        <section>
            <h1>{welcomeMessage}</h1>
            {
                <ItemList items={itemsList} loading={loading} />
            }
        </section>
    )
}

export default ItemListContainer
