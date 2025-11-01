import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="app">
      <Header />
      <main className="main">
        <section className="hero">
          <h1>Appscrip Frontend Assignment</h1>
          <p>Built by Naveen Neela using React JS and plain CSS.</p>
        </section>

        <section id="products">
          <h2>Product List</h2>
          {loading ? (
            <p>Loading products...</p>
          ) : (
            <div className="grid">
              {products.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
