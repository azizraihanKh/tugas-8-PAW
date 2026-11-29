
import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import ProductCard from '../components/ProductCard'

function Favorites() {
  const { favorites } = useFavorites()

  return (
    <section>
      <h1>Produk Favorit</h1>

      <p className="favorites-description">
        Daftar produk yang kamu simpan sebagai favorit.
      </p>

      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <h2>Belum Ada Produk Favorit</h2>
          <p>
            Kamu belum menyimpan produk apa pun ke daftar favorit.
          </p>

          <Link to="/products" className="browse-products-button">
            Jelajahi Produk
          </Link>
        </div>
      ) : (
        <div className="product-list">
          {favorites.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Favorites
