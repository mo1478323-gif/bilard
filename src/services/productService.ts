import {
    collection,
    getDocs,
    addDoc,
    deleteDoc,
    doc,
    updateDoc
} from "firebase/firestore";

import { db } from "../firebase/firebase";

import type { Product } from "../types/product";

const PRODUCTS_COLLECTION = "products";



export const getProductsService = async (): Promise<Product[]> => {

    const snapshot = await getDocs(
        collection(db, PRODUCTS_COLLECTION)
    );

    const products: Product[] = [];

    snapshot.forEach((item) => {

        products.push({
            id: item.id,
            ...(item.data() as Product)
        });

    });

    return products;
};



export const addProductService = async (
    product: Product
): Promise<void> => {

    await addDoc(
        collection(db, PRODUCTS_COLLECTION),
        product
    );

};



export const deleteProductService = async (
    id: string
): Promise<void> => {

    await deleteDoc(
        doc(db, PRODUCTS_COLLECTION, id)
    );

};



export const updateProductService = async (
    id: string,
    data: Partial<Product>
): Promise<void> => {

    await updateDoc(
        doc(db, PRODUCTS_COLLECTION, id),
        data
    );

};