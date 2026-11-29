import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, updateQuantity, removeFromCart } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <section className="cart-page">
      <h1>Keranjang Belanja</h1>
      <p className="cart-description">Produk yang kamu pilih untuk dibeli.</p>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Keranjang Masih Kosong</h2>
          <p>Kamu belum menambahkan produk apa pun ke keranjang.</p>
          <Link to="/products" className="browse-products-button">
            Mulai Belanja
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title} />
                </div>

                <div className="cart-item-info">
                  <h3>{item.title}</h3>

                  <p>${item.price.toFixed(2)}</p>

                  <div className="quantity-control">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                  <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>

                  <button
                    className="remove-cart-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Hapus Produk
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Ringkasan Belanja</h2>

            <p>
              Total: <strong>${totalPrice.toFixed(2)}</strong>
            </p>

            <Link to="/checkout" className="checkout-button">
              Lanjut ke Checkout
            </Link>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
