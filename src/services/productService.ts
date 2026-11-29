
import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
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

// Registrar producto
export const registrarProducto = async (producto: Product) => {
  return await addDoc(productosRef, {
    ...producto,
    creadoEn: serverTimestamp(),
  });
};

// Consultar todos los productos
export const consultarProductos = async (): Promise<Product[]> => {
  const respuesta = await getDocs(productosRef);

  return respuesta.docs.map((documento) => ({
    id: documento.id,
    ...documento.data(),
  })) as Product[];
};

// Editar producto existente
export const editarProducto = async (
  id: string,
  producto: Product
) => {
  const referencia = doc(db, "productos", id);

  return await updateDoc(referencia, {
    nombre: producto.nombre,
    categoria: producto.categoria,
    precio: producto.precio,
    stock: producto.stock,
    proveedor: producto.proveedor,
  });
};

// Eliminar producto
export const eliminarProducto = async (id: string) => {
  const referencia = doc(db, "productos", id);

  return await deleteDoc(referencia);
};
