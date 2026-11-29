import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="product-card-link">
      <article className="product-card">
        <div className="product-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-info">
          <p className="product-category">{product.category}</p>

          <h3>{product.title}</h3>

          <div className="product-rating">
            <span>★ {product.rating.rate}</span>
            <span>({product.rating.count} ulasan)</span>
          </div>

          <p className="product-price">${product.price.toFixed(2)}</p>
        </div>
      </article>
    </Link>
  );
}

export default ProductCard;
