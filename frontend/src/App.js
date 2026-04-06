import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div>
      <h2 className="text-center mt-3">🛍 Product Store</h2>
      <ProductList />
    </div>
  );
}

export default App;