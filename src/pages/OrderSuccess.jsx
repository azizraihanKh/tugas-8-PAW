import { Link } from "react-router-dom";
import { useOrders } from "../context/OrdersContext";

function OrderSuccess() {
  const { orders } = useOrders();

  const latestOrder = orders[orders.length - 1];

  if (!latestOrder) {
    return (
      <section className="order-success-page">
        <div className="order-success-header">
          <h1>Belum Ada Pesanan</h1>
          <p>Kamu belum menyelesaikan pesanan apa pun.</p>
          <Link to="/products" className="order-success-button">
            Mulai Belanja
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="order-success-page">
      <div className="order-success-header">
        <div className="order-success-icon">✓</div>

        <h1>Pesanan Berhasil!</h1>

        <p>
          Terima kasih sudah berbelanja di Toko Online. Pesanan kamu berhasil
          dibuat.
        </p>
      </div>

      <div className="order-success-section">
        <h2>Detail Pesanan</h2>

        <p>
          Nomor Pesanan: <strong>#{latestOrder.id}</strong>
        </p>

        <p>
          Tanggal: <strong>{latestOrder.orderDate}</strong>
        </p>

        <h3>Produk</h3>

        {latestOrder.items.map((item) => (
          <div className="order-success-item" key={item.id}>
            <span>
              {item.title} × {item.quantity}
            </span>

            <strong>${(item.price * item.quantity).toFixed(2)}</strong>
          </div>
        ))}

        <div className="order-success-total">
          <span>Total Pesanan</span>
          <strong>${latestOrder.totalPrice.toFixed(2)}</strong>
        </div>
      </div>

      <div className="order-success-section">
        <h2>Alamat Pengiriman</h2>

        <div className="order-success-address">
          <p>{latestOrder.shippingAddress.name}</p>
          <p>{latestOrder.shippingAddress.phone}</p>
          <p>
            {latestOrder.shippingAddress.address},{" "}
            {latestOrder.shippingAddress.district},{" "}
            {latestOrder.shippingAddress.city},{" "}
            {latestOrder.shippingAddress.province},{" "}
            {latestOrder.shippingAddress.postalCode}
          </p>
        </div>
      </div>

      <Link to="/products" className="order-success-button">
        Kembali Belanja
      </Link>
    </section>
  );
}

export default OrderSuccess;
