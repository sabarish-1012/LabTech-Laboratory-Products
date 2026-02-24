import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const hasImage = Boolean(product.image);

  return (
    <article className="card">
      <div className="card-media">
        {hasImage ? (
          <img
            src={product.image}
            alt={product.name}
            className="card-image"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="card-image-fallback">
            <span>Image Updating Soon</span>
          </div>
        )}
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p>{product.short}</p>
        <Link className="card-link" to={`/products/${product.id}`}>
          View Details
        </Link>
      </div>
    </article>
  );
}

export default ProductCard;
