
import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase";

export interface Product {
  id?: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock: number;
  proveedor: {
    nombre: string;
    ciudad: string;
  };
}

const productosRef = collection(db, "productos");

export const registrarProducto = async (producto: Product) => {
  return await addDoc(productosRef, {
    ...producto,
    creadoEn: serverTimestamp(),
  });
};
