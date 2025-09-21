// src/pages/Home.jsx
import { Link } from "react-router-dom";
import products from "../data/Products";
import "./home.css"; // Import the CSS file

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Kalungu Banana Fiber</h1>
          <p>Sustainable, eco-friendly banana fiber products from Uganda</p>
          <Link to="/shop" className="btn">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <h2>Our Products</h2>
        <div className="products-grid">
          {products.map((p) => (
            <Link to={`/shop/${p.id}`} key={p.id} className="product-card">
              <img src={p.image} alt={p.name} />
              <div className="product-info">
                <h3>{p.name}</h3>
                <p>${p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
