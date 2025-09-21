// src/pages/Product.jsx
import { useParams } from "react-router-dom";
import products from "../data/Products";

export default function Product() {
  const { id } = useParams();
  const product = products.find((p) => p.id.toString() === id);

  if (!product) return <div className="container"><p>Product not found.</p></div>;

  return (
    <div className="container">
      <img src={product.image} alt={product.name} style={{ width: "300px", borderRadius: "8px" }} />
      <h1>{product.name}</h1>
      <p>Price: ${product.price}</p>
      <button style={{ padding: "10px 20px", background: "black", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
        Add to Cart
      </button>
    </div>
  );
}
