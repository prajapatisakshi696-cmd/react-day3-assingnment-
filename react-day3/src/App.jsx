import { useState } from "react";
import ProductCatalog from "./productcatalog";
import FruitApp from "./fruitapp";

function App() {
  const [tab, setTab] = useState("products");

  return (
    <div style={{ padding: "20px" }}>
      {/* Buttons to switch between apps */}
      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setTab("products")}
          style={{
            marginRight: "10px",
            padding: "8px 16px",
            background: tab === "products" ? "#2563eb" : "#e5e7eb",
            color: tab === "products" ? "#fff" : "#000",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Product Catalog
        </button>

        <button
          onClick={() => setTab("fruits")}
          style={{
            padding: "8px 16px",
            background: tab === "fruits" ? "#2563eb" : "#e5e7eb",
            color: tab === "fruits" ? "#fff" : "#000",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Fruit App
        </button>
      </div>

      {/* Conditional Rendering */}
      {tab === "products" ? <ProductCatalog /> : <FruitApp />}
    </div>
  );
}

export default App;
