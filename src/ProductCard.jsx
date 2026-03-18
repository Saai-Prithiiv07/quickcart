function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p><strong>₹{product.price}</strong></p>
      <p>{product.category}</p>
    </div>
  );
}

export default ProductCard;