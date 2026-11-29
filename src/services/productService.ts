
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
  onSnapshot,
  limit,
  startAfter,
  type QueryDocumentSnapshot,
  type DocumentData,
} from "firebase/firestore";

import { db } from "../firebase";

// INTERFAZ DE PRODUCTOS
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

// COLECCIÓN DE FIRESTORE
const productosRef = collection(db, "productos");

// ACTIVIDAD 1: REGISTRAR PRODUCTO
export const registrarProducto = async (producto: Product) => {
  return await addDoc(productosRef, {
    ...producto,
    creadoEn: serverTimestamp(),
  });
};

// ACTIVIDAD 2: CONSULTAR PRODUCTOS
export const consultarProductos = async (): Promise<Product[]> => {
  const respuesta = await getDocs(productosRef);

  return respuesta.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  })) as Product[];
};

// ACTIVIDAD 2: EDITAR PRODUCTO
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

// ACTIVIDAD 2: ELIMINAR PRODUCTO
export const eliminarProducto = async (id: string) => {
  const referencia = doc(db, "productos", id);

  return await deleteDoc(referencia);
};

// ACTIVIDAD 3: CONSULTAR TECNOLOGÍA CON STOCK
export const consultarProductosTecnologia = async (): Promise<Product[]> => {
  const consulta = query(
    productosRef,
    where("categoria", "==", "Tecnología"),
    where("stock", ">", 0),
    orderBy("stock", "asc")
  );

  const respuesta = await getDocs(consulta);

  return respuesta.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  })) as Product[];
};

// ACTIVIDAD 4: ESCUCHAR CAMBIOS EN TIEMPO REAL
export const escucharProductos = (
  callback: (productos: Product[]) => void,
  callbackError?: (error: Error) => void
) => {
  console.log("Iniciando escucha en tiempo real...");

  const cancelarSuscripcion = onSnapshot(
    productosRef,
    (snapshot) => {
      const productos = snapshot.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id,
      })) as Product[];

      console.log("Cambios recibidos de Firebase:", productos);

      callback(productos);
    },
    (error) => {
      console.error("Error al escuchar productos:", error);
      callbackError?.(error);
    }
  );

  return cancelarSuscripcion;
};

// ACTIVIDAD 5: CONSULTAR PRODUCTOS PAGINADOS
export const consultarProductosPaginados = async (
  ultimoDocumento?: QueryDocumentSnapshot<DocumentData>
) => {
  const consulta = ultimoDocumento
    ? query(
        productosRef,
        orderBy("nombre", "asc"),
        startAfter(ultimoDocumento),
        limit(5)
      )
    : query(
        productosRef,
        orderBy("nombre", "asc"),
        limit(5)
      );

  const respuesta = await getDocs(consulta);

  const productos = respuesta.docs.map((documento) => ({
    ...documento.data(),
    id: documento.id,
  })) as Product[];

  const ultimoVisible =
    respuesta.docs.length > 0
      ? respuesta.docs[respuesta.docs.length - 1]
      : undefined;

  return {
    productos,
    ultimoVisible,
  };
};
