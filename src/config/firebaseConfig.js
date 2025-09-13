import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import ENVIRONMENT from "./enviroment";

const firebaseConfig = {
    apiKey: ENVIRONMENT.FIREBASE.API_KEY,
    authDomain: ENVIRONMENT.FIREBASE.AUTH_DOMAIN,
    projectId: ENVIRONMENT.FIREBASE.PROJECT_ID,
    storageBucket: ENVIRONMENT.FIREBASE.STORAGE_BUCKET,
    messagingSenderId: ENVIRONMENT.FIREBASE.MESSAGING_SENDER_ID,
    appId: ENVIRONMENT.FIREBASE.APP_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
