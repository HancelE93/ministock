
import { useEffect, useState } from "react";
import {
  consultarProductosPaginados,
  type Product,
} from "../services/productService";
import type {
  QueryDocumentSnapshot,
  DocumentData,
} from "firebase/firestore";

function ProductPagination() {
  const [productos, setProductos] = useState<Product[]>([]);
  const [ultimoVisible, setUltimoVisible] =
    useState<QueryDocumentSnapshot<DocumentData>>();
  const [cursores, setCursores] = useState<
    (QueryDocumentSnapshot<DocumentData> | undefined)[]
  >([undefined]);

  const [paginaActual, setPaginaActual] = useState(0);
  const [cargando, setCargando] = useState(true);

  // CARGAR PRIMERA PÁGINA
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const resultado = await consultarProductosPaginados();

        setProductos(resultado.productos);
        setUltimoVisible(resultado.ultimoVisible);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  // SIGUIENTE PÁGINA
  const siguientePagina = async () => {
    if (!ultimoVisible) return;

    setCargando(true);

    try {
      const resultado = await consultarProductosPaginados(
        ultimoVisible
      );

      if (resultado.productos.length > 0) {
        setProductos(resultado.productos);
        setUltimoVisible(resultado.ultimoVisible);

        setCursores((actuales) => [
          ...actuales.slice(0, paginaActual + 1),
          ultimoVisible,
        ]);

        setPaginaActual(paginaActual + 1);
      }
    } catch (error) {
      console.error("Error al avanzar de página:", error);
    } finally {
      setCargando(false);
    }
  };

  // PÁGINA ANTERIOR
  const paginaAnterior = async () => {
    if (paginaActual === 0) return;

    const paginaPrev = paginaActual - 1;
    const cursor = cursores[paginaPrev];

    setCargando(true);

    try {
      const resultado = await consultarProductosPaginados(cursor);

      setProductos(resultado.productos);
      setUltimoVisible(resultado.ultimoVisible);
      setCursores((actuales) => actuales.slice(0, paginaActual));
      setPaginaActual(paginaPrev);
    } catch (error) {
      console.error("Error al regresar de página:", error);
    } finally {
      setCargando(false);
    }
  };

  if (cargando && productos.length === 0) {
    return <p>Cargando productos...</p>;
  }

  return (
    <section className="product-list">
      <h2>Productos paginados</h2>

      <p>
        Página {paginaActual + 1} - Mostrando {productos.length} productos
      </p>

      {productos.length === 0 ? (
        <p>No hay productos para mostrar.</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
              </tr>
            </thead>

            <tbody>
              {productos.map((producto) => (
                <tr key={producto.id}>
                  <td>{producto.nombre}</td>
                  <td>{producto.categoria}</td>
                  <td>${producto.precio.toFixed(2)}</td>
                  <td>{producto.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="pagination-buttons">
        <button
          onClick={paginaAnterior}
          disabled={paginaActual === 0 || cargando}
        >
          Anterior
        </button>

        <button
          onClick={siguientePagina}
          disabled={productos.length < 5 || cargando}
        >
          Siguiente
        </button>
      </div>
    </section>
  );
}

export default ProductPagination;
