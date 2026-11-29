
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="greeting-card">
        <div className="greeting-content">
          <span className="greeting-label">SELAMAT DATANG</span>

          <h1>
            Halo, Selamat
            <br />
            Datang di Toko Online!
          </h1>

          <p>
            Temukan berbagai produk yang kamu butuhkan
            dengan mudah melalui toko online kami.
          </p>

          <Link to="/products" className="greeting-button">
            Mulai Belanja
            <span>→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
