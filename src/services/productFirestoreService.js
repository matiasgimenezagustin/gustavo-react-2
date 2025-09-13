import { addDoc, collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../config/firebaseConfig";



export const getProductsByCategory = async (category) => {
    try {
        const productsRef = collection(db, "products");

        let queryRef;
        if (category) {
            queryRef = query(productsRef, where("category", "==", category));
        } else {
            queryRef = productsRef;
        }

        const querySnapshot = await getDocs(queryRef);
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));
    } catch (error) {
        console.error("Error obteniendo productos:", error);
        return [];
    }
};

export const addProduct = async (product) => {
    try {
        const docRef = await addDoc(collection(db, "products"), product);
        console.log("Producto agregado con ID: ", docRef.id);
        return docRef.id;
    } catch (error) {
        console.error("Error agregando producto: ", error);
    }
};


export const getProductById = async (id) => {
    try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return {
                id: docSnap.id,
                ...docSnap.data(),
            };
        } else {
            console.warn("No se encontró el producto con id:", id);
            return null;
        }
    } catch (error) {
        console.error("Error obteniendo producto por id:", error);
        return null;
    }
};


export const getFullCartFromDB = async (cart) => {
    try {

        const fullCart = await Promise.all(
            cart.map(async (item) => {
                const docRef = doc(db, "products", item.product_id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    return {
                        id: docSnap.id,
                        ...docSnap.data(),
                        quantity: item.quantity,
                    };
                } else {
                    console.warn("Producto no encontrado:", item.product_id);
                    return null;
                }
            })
        );

        

        return fullCart
    } catch (error) {
        console.error("Error obteniendo productos del carrito:", error);
        return [];
    }
}