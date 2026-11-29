
import {
  collection,
  addDoc,
  serverTimestamp,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
} from "firebase/firestore";

import { db } from "../firebase";

// Modelo de productos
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

// Colección de Firestore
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

// Editar producto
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

// Consultar productos de Tecnología con stock disponible
export const consultarProductosTecnologia = async (): Promise<Product[]> => {
  const consulta = query(
    productosRef,
    where("categoria", "==", "Tecnología"),
    where("stock", ">", 0),
    orderBy("stock", "asc")
  );

  const respuesta = await getDocs(consulta);

  return respuesta.docs.map((documento) => ({
    id: documento.id,
    ...documento.data(),
  })) as Product[];
};
