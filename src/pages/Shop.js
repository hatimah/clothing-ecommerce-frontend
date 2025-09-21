// src/pages/Shop.jsx
import { Link } from "react-router-dom";
import products from "../data/Products";

export default function Shop() {
  return (
    <div className="container">
      <h1>Shop</h1>
      <div className="grid">
        {products.map((p) => (
          <Link to={`/shop/${p.id}`} key={p.id} className="card">
            <img src={p.image} alt={p.name} style={{ width: "100%", height: "200px", objectFit: "cover" }} />
            <h2>{p.name}</h2>
            <p>${p.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
