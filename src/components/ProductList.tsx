
import { useEffect, useState } from "react";
import {
  escucharProductos,
  editarProducto,
  eliminarProducto,
  type Product,
} from "../services/productService";

function ProductList() {
  const [productos, setProductos] = useState<Product[]>([]);
  const [cargando, setCargando] = useState(true);
  const [productoEditar, setProductoEditar] = useState<Product | null>(null);

  // Escuchar cambios de Firebase en tiempo real
  useEffect(() => {
    const cancelarSuscripcion = escucharProductos(
      (resultado) => {
        setProductos(resultado);
        setCargando(false);
      },
      (error) => {
        console.error("Error al escuchar productos:", error);
        setCargando(false);
      }
    );

    // Cancelar la suscripción al desmontar el componente
    return () => {
      cancelarSuscripcion();
    };
  }, []);

  // Guardar cambios del producto
  const guardarCambios = async () => {
    if (!productoEditar?.id) return;

    if (
      !productoEditar.nombre.trim() ||
      !productoEditar.categoria.trim() ||
      !productoEditar.proveedor?.nombre?.trim() ||
      !productoEditar.proveedor?.ciudad?.trim() ||
      productoEditar.precio < 0 ||
      productoEditar.stock < 0
    ) {
      alert("Completa los campos y evita valores negativos.");
      return;
    }

    try {
      await editarProducto(productoEditar.id, productoEditar);

      // Actualizar inmediatamente la tabla local
      setProductos((prev) =>
        prev.map((p) =>
          p.id === productoEditar.id ? { ...productoEditar } : p
        )
      );

      setProductoEditar(null);
      alert("Producto actualizado correctamente");
    } catch (error) {
      console.error("Error al editar:", error);
      alert("No se pudo actualizar el producto");
    }
  };

  // Eliminar producto
  const borrarProducto = async (id: string) => {
    const confirmar = window.confirm(
      "¿Estás seguro de eliminar este producto?"
    );

    if (!confirmar) return;

    try {
      await eliminarProducto(id);

      // Remover inmediatamente de la tabla local
      setProductos((prev) => prev.filter((p) => p.id !== id));

      alert("Producto eliminado correctamente");
    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("No se pudo eliminar el producto");
    }
  };

  if (cargando) {
    return <p>Cargando productos...</p>;
  }

  return (
    <section className="product-list">
      <h2>Productos registrados</h2>

      {productos.length === 0 ? (
        <p>No hay productos registrados.</p>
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
                <th>Acciones</th>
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

                  <td>
                    <button
                      onClick={() =>
                        setProductoEditar({
                          ...producto,
                          proveedor: {
                            nombre: producto.proveedor?.nombre || "",
                            ciudad: producto.proveedor?.ciudad || "",
                          },
                        })
                      }
                    >
                      Editar
                    </button>

                    <button
                      onClick={() => borrarProducto(producto.id!)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {productoEditar && (
        <div className="edit-form">
          <h3>Editar producto</h3>

          <label>Nombre</label>
          <input
            value={productoEditar.nombre}
            onChange={(e) =>
              setProductoEditar({
                ...productoEditar,
                nombre: e.target.value,
              })
            }
          />

          <label>Categoría</label>
          <input
            value={productoEditar.categoria}
            onChange={(e) =>
              setProductoEditar({
                ...productoEditar,
                categoria: e.target.value,
              })
            }
          />

          <label>Precio</label>
          <input
            type="number"
            min="0"
            value={productoEditar.precio}
            onChange={(e) =>
              setProductoEditar({
                ...productoEditar,
                precio: Number(e.target.value),
              })
            }
          />

          <label>Stock</label>
          <input
            type="number"
            min="0"
            value={productoEditar.stock}
            onChange={(e) =>
              setProductoEditar({
                ...productoEditar,
                stock: Number(e.target.value),
              })
            }
          />

          <label>Nombre del proveedor</label>
          <input
            value={productoEditar.proveedor?.nombre || ""}
            onChange={(e) =>
              setProductoEditar({
                ...productoEditar,
                proveedor: {
                  nombre: e.target.value,
                  ciudad: productoEditar.proveedor?.ciudad || "",
                },
              })
            }
          />

          <label>Ciudad</label>
          <input
            value={productoEditar.proveedor?.ciudad || ""}
            onChange={(e) =>
              setProductoEditar({
                ...productoEditar,
                proveedor: {
                  nombre: productoEditar.proveedor?.nombre || "",
                  ciudad: e.target.value,
                },
              })
            }
          />

          <button onClick={guardarCambios}>
            Guardar cambios
          </button>

          <button onClick={() => setProductoEditar(null)}>
            Cancelar
          </button>
        </div>
      )}
    </section>
  );
}

export default ProductList;
