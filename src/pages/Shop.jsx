import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import "../styles/Shop.css";

function Shop() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "https://dummyjson.com/products"
      );

      setProducts(response.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="shop-page">
      <h1>Shop</h1>

      <div className="shop-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default Shop;