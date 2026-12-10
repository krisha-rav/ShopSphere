
import { useState, useEffect } from "react";

import Hero from "./hero";
import ProductCard from "./productcard";

function Home({ search }) {

    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState("All");


const trendingProducts = [...products]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 4);


    // Get products from backend
    useEffect(() => {

        fetch("http://localhost:5600/api/products")

            .then((response) => response.json())

            .then((data) => {
                setProducts(data);
            })

            .catch((error) => {
                console.log("Error fetching products:", error);
            });

    }, []);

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

            <Hero />
            
<section className="trending-section">
  <h2>🔥 Trending Now</h2>
  <p>Discover what's popular right now!</p>

  <div className="product-grid">
    {trendingProducts.map((product) => (
      <ProductCard
        key={product._id}
        product={product}
      />
    ))}
  </div>
</section>


            <div className="products-section" id="products">

                <div className="section-heading">

                    <div>
                        <p>OUR COLLECTION</p>
                        <h2>Explore Products</h2>
                    </div>

                    <span>{filteredProducts.length} Products</span>

                </div>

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

                <div className="product-grid">

                    {filteredProducts.length > 0 ? (

                        filteredProducts.map((product) => (

                            <ProductCard
                                key={product._id}
                                product={product}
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

export default Home;
