import React, { useEffect, useState } from "react";
import API from "../api";
import Loader from "./Loader";
import ErrorAlert from "./ErrorAlert";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then(res => {
        setProducts(res.data);
        setFiltered(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("⚠ Failed to fetch products");
        setLoading(false);
      });
  }, []);

  // SEARCH FILTER
  useEffect(() => {
    const result = products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, products]);

  // ADD TO CART
  const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart`);
  };

  if (loading) return <Loader />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="container mt-4">

      {/* SEARCH BAR */}
      <input
        type="text"
        placeholder="Search products..."
        className="form-control mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h5>🛒 Cart Items: {cart.length}</h5>

      <div className="row">
        {filtered.length === 0 ? (
          <h4 className="text-center">No Products Found</h4>
        ) : (
          filtered.map(p => (
            <div className="col-md-4" key={p._id}>
              <div className="card product-card mb-4 shadow-sm">

                <img
                  src={p.image}
                  className="card-img-top"
                  alt={p.name}
                />

                <div className="card-body">
                  <h5>{p.name}</h5>
                  <p>{p.description}</p>
                  <h6>₹{p.price}</h6>

                  <button
                    className="btn btn-primary w-100"
                    onClick={() => addToCart(p)}
                  >
                    Add to Cart
                  </button>
                </div>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductList;