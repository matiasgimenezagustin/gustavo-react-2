import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "../config/firebaseConfig";

export const confirmCheckout = async (
    cart,
    total,
    name,
    phone,
    email
) => {
    try {
        const order = {
            buyer: {
                name,
                phone,
                email,
            },
            items: cart.map(item => ({
                product_id: item.product_id,
                quantity: item.quantity,
            })),
            total,
            createdAt: Timestamp.now(),
            status: "pending",
        };

        const docRef = await addDoc(collection(db, "orders"), order);

        console.log("Orden creada con ID:", docRef.id);
        return docRef.id;
    } catch (error) {
        console.error("Error confirmando checkout:", error);
        return null;
    }
};
