
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyC2PAKxUYuz8PWBrp3nRUDQn3BTRZCtXkA",
    authDomain: "g-89-adc6b.firebaseapp.com",
    projectId: "g-89-adc6b",
    storageBucket: "g-89-adc6b.firebasestorage.app",
    messagingSenderId: "518168803336",
    appId: "1:518168803336:web:ea0ac76fff15c8c980939bd",
    measurementId: "G-V9HVL36KDM",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);