import "./ProductCard.css";
function ProductCard({ name, price, onAddToCart }) {
  return (
    <div className="product-card">
      <h2>{name}</h2>
      <p>₹{price}</p>
      <button onClick={onAddToCart}>Add to cart</button>
    </div>
  );
}

export default ProductCard;