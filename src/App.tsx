
import ProductForm from "./components/ProductForm";
import "./App.css";

function App() {
  return (
    <main className="app-container">
      <header className="app-header">
        <div>
          <span className="brand-label">MINISTOCK</span>
          <h1>Sistema de inventario</h1>
          <p>Gestiona tus productos de forma sencilla y eficiente.</p>
        </div>
      </header>

      <section className="dashboard">
        <ProductForm />
      </section>
    </main>
  );
}

export default App;
