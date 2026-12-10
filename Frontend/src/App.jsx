
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";

import products from "./data/products";

import "./App.css";

function App() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);

  // Add product to cart
  const addToCart = (product) => {
    setCart([...cart, product]);
    alert("Product added to cart!");
  };

  // Filter products
  const filteredProducts = products.filter((product) => {

    const searchMatch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || product.category === category;

    return searchMatch && categoryMatch;
  });

  const categories = [
    "All",
    "Electronics",
    "Fashion",
    "Home",
    "Beauty"
  ];

  return (
    <div>

      <Navbar
        search={search}
        setSearch={setSearch}
        cartCount={cart.length}
      />

      <Hero />

      <div className="products-section" id="products">

        <div className="section-heading">
          <div>
            <p>OUR COLLECTION</p>
            <h2>Explore Products</h2>
          </div>

          <span>{filteredProducts.length} Products</span>
        </div>

        {/* Category buttons */}
        <div className="category-buttons">

          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Product cards */}
        <div className="product-grid">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))

          ) : (

            <h3>No products found!</h3>

          )}

        </div>

      </div>

      <footer className="footer">
        <h2>ShopSphere</h2>
        <p>Your everyday shopping destination.</p>
        <p>© 2026 ShopSphere. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
