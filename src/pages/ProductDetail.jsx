import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useFavorites } from "../context/FavoritesContext";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p>Memuat detail produk...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!product || !product.id) {
    return <p>Produk tidak ditemukan.</p>;
  }

  return (
    <section className="product-detail">
      <Link to="/products" className="back-link">
        ← Kembali ke Produk
      </Link>

      <div className="detail-content">
        <div className="detail-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="detail-info">
          <p className="product-category">{product.category}</p>

          <h1>{product.title}</h1>

          <div className="product-rating">
            <span>★ {product.rating?.rate ?? "-"}</span>
            <span>({product.rating?.count ?? 0} ulasan)</span>
          </div>

          <h2 className="detail-price">${product.price.toFixed(2)}</h2>

          <button className="cart-button" onClick={() => addToCart(product)}>
            + Tambah ke Keranjang
          </button>

          <button
            className={`favorite-button ${
              isFavorite(product.id) ? "favorited" : ""
            }`}
            onClick={() => toggleFavorite(product)}
          >
            {isFavorite(product.id)
              ? "♥ Hapus dari Favorit"
              : "♡ Tambahkan ke Favorit"}
          </button>

          <p className="detail-description">{product.description}</p>
        </div>
      </div>
    </section>
  );
}

export default ProductDetail;
