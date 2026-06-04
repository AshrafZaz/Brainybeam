function ProductCard({ product }) {
  return (
    <div className="card">
      <img
        src={product.thumbnail}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>{product.description}</p>

      <p>Price: ${product.price}</p>

      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;