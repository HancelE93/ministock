
import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import ConsultarProductos from "./components/ConsultarProductos";
import ProductPagination from "./components/ProductPagination";
import "./App.css";

type Seccion =
  | "inicio"
  | "registro"
  | "inventario"
  | "consultas"
  | "paginacion";

function App() {
  const [seccion, setSeccion] = useState<Seccion>("inicio");

  const menu = [
    { id: "inicio", icono: "⌂", nombre: "Dashboard" },
    { id: "registro", icono: "+", nombre: "Registrar producto" },
    { id: "inventario", icono: "▦", nombre: "Inventario" },
    { id: "consultas", icono: "⌕", nombre: "Consultas" },
    { id: "paginacion", icono: "☷", nombre: "Paginación" },
  ];

  const titulos: Record<Seccion, string> = {
    inicio: "Dashboard",
    registro: "Registrar producto",
    inventario: "Gestión de inventario",
    consultas: "Consultas de productos",
    paginacion: "Productos paginados",
  };

  return (
    <main className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">M</div>
          <div>
            <h2>MINISTOCK</h2>
            <span>INVENTORY SYSTEM</span>
          </div>
        </div>

        <div className="sidebar-label">MENÚ PRINCIPAL</div>

        <nav className="sidebar-nav">
          {menu.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${
                seccion === item.id ? "active" : ""
              }`}
              onClick={() => setSeccion(item.id as Seccion)}
            >
              <span className="nav-icon">{item.icono}</span>
              {item.nombre}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-avatar">A</div>
          <div>
            <strong>Administrador</strong>
            <span>Panel de control</span>
          </div>
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">MINISTOCK / SISTEMA</span>
            <h1>{titulos[seccion]}</h1>
          </div>

          <div className="system-status">
            <span className="status-dot"></span>
            Sistema activo
          </div>
        </header>

        <div className="page-content">
          {seccion === "inicio" && (
            <section className="welcome-panel">
              <span className="welcome-label">CENTRO DE CONTROL</span>
              <h2>Bienvenido a MiniStock</h2>
              <p>
                Administra tus productos, consulta el inventario
                y controla tus registros desde un solo lugar.
              </p>

              <button onClick={() => setSeccion("inventario")}>
                Ver inventario →
              </button>

              <div className="welcome-grid">
                <button onClick={() => setSeccion("registro")}>
                  <span>＋</span>
                  <strong>Registrar producto</strong>
                  <small>Agregar un nuevo producto</small>
                </button>

                <button onClick={() => setSeccion("inventario")}>
                  <span>▦</span>
                  <strong>Inventario</strong>
                  <small>Consultar y administrar productos</small>
                </button>

                <button onClick={() => setSeccion("consultas")}>
                  <span>⌕</span>
                  <strong>Consultas</strong>
                  <small>Buscar productos por filtros</small>
                </button>

                <button onClick={() => setSeccion("paginacion")}>
                  <span>☷</span>
                  <strong>Paginación</strong>
                  <small>Visualizar productos por páginas</small>
                </button>
              </div>
            </section>
          )}

          {seccion === "registro" && <ProductForm />}

          {seccion === "inventario" && <ProductList />}

          {seccion === "consultas" && <ConsultarProductos />}

          {seccion === "paginacion" && <ProductPagination />}
        </div>

        <footer className="main-footer">
          MINISTOCK © 2026 · Sistema de gestión de inventario
        </footer>
      </section>
    </main>
  );
}

export default App;
