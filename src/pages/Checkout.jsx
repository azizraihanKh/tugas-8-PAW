import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";

function Checkout() {
  const { cart, clearCart } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    province: "",
    city: "",
    district: "",
    address: "",
    postalCode: "",
  });

  const [errors, setErrors] = useState({});

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Nama penerima wajib diisi.";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Nama minimal 3 karakter.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Nomor telepon wajib diisi.";
    } else if (!/^[0-9]{10,15}$/.test(formData.phone)) {
      newErrors.phone = "Nomor telepon harus 10–15 digit angka.";
    }

    if (!formData.province.trim()) {
      newErrors.province = "Provinsi wajib diisi.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "Kota/kabupaten wajib diisi.";
    }

    if (!formData.district.trim()) {
      newErrors.district = "Kecamatan wajib diisi.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Alamat lengkap wajib diisi.";
    } else if (formData.address.trim().length < 10) {
      newErrors.address = "Alamat minimal 10 karakter.";
    }

    if (!/^[0-9]{5}$/.test(formData.postalCode)) {
      newErrors.postalCode = "Kode pos harus terdiri dari 5 digit.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (validateForm()) {
      const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      );

      addOrder({
        items: cart,
        shippingAddress: formData,
        totalPrice,
      });

      clearCart();

      navigate("/order-success");
    }
  }

  if (cart.length === 0) {
    return (
      <section className="checkout-page">
        <h1>Checkout</h1>
        <p>Keranjang belanjamu masih kosong.</p>
        <Link to="/products" className="browse-products-button">
          Mulai Belanja
        </Link>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <h1>Checkout</h1>
      <p className="checkout-description">
        Lengkapi alamat pengiriman untuk melanjutkan pesanan.
      </p>

      <div className="checkout-content">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Alamat Pengiriman</h2>

          <div className="form-group">
            <label>Nama Penerima</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Masukkan nama penerima"
            />
            {errors.name && <p className="form-error">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label>Nomor Telepon</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Contoh: 081234567890"
            />
            {errors.phone && <p className="form-error">{errors.phone}</p>}
          </div>

          <div className="form-group">
            <label>Provinsi</label>
            <input
              type="text"
              name="province"
              value={formData.province}
              onChange={handleChange}
              placeholder="Masukkan provinsi"
            />
            {errors.province && <p className="form-error">{errors.province}</p>}
          </div>

          <div className="form-group">
            <label>Kota/Kabupaten</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Masukkan kota atau kabupaten"
            />
            {errors.city && <p className="form-error">{errors.city}</p>}
          </div>

          <div className="form-group">
            <label>Kecamatan</label>
            <input
              type="text"
              name="district"
              value={formData.district}
              onChange={handleChange}
              placeholder="Masukkan kecamatan"
            />
            {errors.district && <p className="form-error">{errors.district}</p>}
          </div>

          <div className="form-group">
            <label>Alamat Lengkap</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Nama jalan, nomor rumah, RT/RW, dan detail lainnya"
              rows="4"
            />
            {errors.address && <p className="form-error">{errors.address}</p>}
          </div>

          <div className="form-group">
            <label>Kode Pos</label>
            <input
              type="text"
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              placeholder="Contoh: 45411"
            />
            {errors.postalCode && (
              <p className="form-error">{errors.postalCode}</p>
            )}
          </div>

          <button type="submit" className="checkout-submit-button">
            Checkout
          </button>
        </form>

        <aside className="checkout-summary">
          <h2>Ringkasan Pesanan</h2>

          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>
                {item.title} × {item.quantity}
              </span>
              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
          ))}

          <div className="checkout-total">
            <span>Total Produk</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Checkout;
