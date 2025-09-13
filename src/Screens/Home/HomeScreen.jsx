import React from 'react'
import { useParams } from 'react-router'
import Navbar from '../../Components/Navbar/Navbar'
import ItemListContainer from '../../Components/ItemListContainer/ItemListContainer'

const HomeScreen = () => {
    const { category } = useParams()

    return (
        <>
            <Navbar />
            <main>
                <ItemListContainer
                    welcomeMessage={category ? `Bienvenido al catálogo de ${category}` : "Catálogo de productos"}
                    category={category}
                />
            </main>
        </>
    )
}

export default HomeScreen
