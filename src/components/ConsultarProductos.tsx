
import { useState } from "react";
import {
  consultarProductosTecnologia,
  type Product,
} from "../services/productService";

function ConsultarProductos() {
  const [productos, setProductos] = useState<Product[]>([]);
  const [consultado, setConsultado] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const buscarProductos = async () => {
    setCargando(true);
    setError("");

    try {
      const resultado = await consultarProductosTecnologia();
      setProductos(resultado);
      setConsultado(true);
    } catch (error) {
      console.error("Error en la consulta:", error);
      setError(
        "No se pudo realizar la consulta. Revisa el índice de Firestore."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="product-list">
      <h2>Consultar productos</h2>

      <p>
        Productos de Tecnología con stock mayor que cero,
        ordenados por stock de menor a mayor.
      </p>

      <button onClick={buscarProductos} disabled={cargando}>
        {cargando ? "Consultando..." : "Consultar productos"}
      </button>

      {error && <p>{error}</p>}

      {consultado && (
        <>
          <h3>Resultados encontrados: {productos.length}</h3>

          {productos.length === 0 ? (
            <p>No hay productos que cumplan los criterios.</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Stock</th>
                    <th>Proveedor</th>
                    <th>Ciudad</th>
                  </tr>
                </thead>

                <tbody>
                  {productos.map((producto) => (
                    <tr key={producto.id}>
                      <td>{producto.nombre}</td>
                      <td>{producto.categoria}</td>
                      <td>${Number(producto.precio || 0).toFixed(2)}</td>
                      <td>{producto.stock}</td>
                      <td>{producto.proveedor?.nombre}</td>
                      <td>{producto.proveedor?.ciudad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ConsultarProductos;
