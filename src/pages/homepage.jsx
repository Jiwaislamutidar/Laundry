import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Langkah A: Tambah import ini
import './homepage.css'; 

function Homepage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="homepage-container">
      {/* TopNavBar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-wrapper">
          {/* Brand */}
          <div className="navbar-brand">
            <img alt="HydroWash Logo" className="logo-img" src="/images/hydrowash.png" />
            <span className="brand-name">HydroWash</span>
          </div>
          
          {/* Actions */}
          <div className="navbar-actions">
            <button className="btn-secondary-text">Cek Pesanan</button>
            
            {/* Langkah B: Ubah button menjadi Link */}
            <Link to="/laundrysekarang" className="btn-primary" style={{ textDecoration: 'none' }}>
              Laundry Sekarang
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero-section">
        <div className="hero-wrapper">
          {/* Hero Left: Text Content */}
          <div className="hero-content">
            <span className="hero-badge">#1 Laundry Terpercaya di Indonesia</span>
            <h1 className="hero-title">
              Kesegaran & Kebersihan <br /> <span className="text-highlight">Sempurna</span> Untuk Anda
            </h1>
            <p className="hero-description">
              Nikmati layanan laundry premium dengan standar higienis tinggi. Kami menjaga pakaian Anda tetap bersih, wangi, dan awet seperti baru.
            </p>
            <div className="hero-buttons">
              <Link to="/laundrysekarang" className="btn-primary" style={{ textDecoration: 'none' }}>
              Pesan Antar Jemput
            </Link>
              <div className="customer-info">
                <div className="avatar-group">
                  <div className="avatar"><span className="material-symbols-outlined">person</span></div>
                  <div className="avatar-alt"><span className="material-symbols-outlined">person</span></div>
                </div>
                <span className="customer-count">10,000+ Pelanggan Puas</span>
              </div>
            </div>
          </div>

          {/* Hero Right: Image & Floating Card */}
          <div className="hero-image-container">
            <div className="image-wrapper">
              <img alt="Layanan Laundry Premium HydroWash" className="hero-img" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBK4NuKhFf4Vhn4RQKHp7INMAQY_YxN5-_FGvkszBV4PV3LgsP5bvkFQFsntlmtBjcE1kUlsWqMrOBj7Syu-Ss7rnzn-9wPbquqbeLcWvE0xqkYrTrfN_Uhn3UJiDnNM--8sq6mrpR61Rh9lwTonYd6UK5GjLU7wZ5grrd6cqhNbztrbQhRFQHycy-kMkwAA1sXWa_K1bUmv4zi2j1yOUN8lqX_KVU9F4GMt48Jsgk9esrwnD1a3Sw0mQ" />
              <div className="image-overlay"></div>
            </div>
            {/* Floating Info Card */}
            <div className="floating-card">
              <div className="card-header">
                <div className="icon-timer-box">
                  <span className="material-symbols-outlined text-secondary">timer</span>
                </div>
                <span className="card-status">Selesai Kilat</span>
              </div>
              <p className="card-text">Hanya dalam 6 jam, pakaian Anda kembali bersih dan rapi.</p>
            </div>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section className="services-section">
        <div className="services-wrapper">
          <div className="section-header">
            <h2 className="section-title">Layanan Unggulan Kami</h2>
            <div className="title-line"></div>
            <p className="section-subtitle">
              Kami menyediakan berbagai pilihan paket yang dirancang khusus untuk memenuhi kebutuhan kebersihan gaya hidup modern Anda.
            </p>
          </div>
          <div className="services-grid">
            {/* Laundry Kiloan */}
            <div className="service-card">
              <div className="service-icon-box bg-blue">
                <span className="material-symbols-outlined">weight</span>
              </div>
              <h3 className="card-title">Laundry Kiloan</h3>
              <p className="card-desc">Solusi ekonomis untuk kebutuhan harian. Cuci, kering, dan lipat dengan harga terjangkau.</p>
            </div>
            {/* Laundry Kilat */}
            <div className="service-card">
              <div className="service-icon-box bg-teal">
                <span className="material-symbols-outlined">rocket_launch</span>
              </div>
              <h3 className="card-title">Laundry Kilat</h3>
              <p className="card-desc">Butuh cepat? Layanan ekspres kami menjamin pakaian bersih dalam hitungan jam.</p>
            </div>
            {/* Laundry & Setrika */}
            <div className="service-card">
              <div className="service-icon-box bg-blue">
                <span className="material-symbols-outlined">iron</span>
              </div>
              <h3 className="card-title">Laundry & Setrika</h3>
              <p className="card-desc">Paket lengkap. Kami cuci sampai bersih dan setrika hingga licin siap pakai.</p>
            </div>
            {/* Setrika Saja */}
            <div className="service-card">
              <div className="service-icon-box bg-teal">
                <span className="material-symbols-outlined">checkroom</span>
              </div>
              <h3 className="card-title">Setrika Saja</h3>
              <p className="card-desc">Sudah cuci sendiri? Serahkan urusan menyetrika pada ahlinya agar tetap rapi.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cara Kerja Section */}
      <section className="work-section">
        <div className="work-wrapper">
          <div className="section-header">
            <h2 className="section-title">Cara Kerja HydroWash</h2>
            <div className="title-line"></div>
            <p className="section-subtitle">Hanya dengan 4 langkah mudah, pakaian kotor Anda kembali bersih dan wangi tanpa perlu keluar rumah.</p>
          </div>
          
          <div className="work-grid">
            <div className="work-step">
              <div className="step-number">1</div>
              <div className="step-icon"><span className="material-symbols-outlined">touch_app</span></div>
              <h3 className="step-title">Pesan Layanan</h3>
              <p className="step-desc">Hubungi kami via WhatsApp atau website untuk mengatur jadwal penjemputan.</p>
            </div>
            <div className="work-step">
              <div className="step-number">2</div>
              <div className="step-icon"><span className="material-symbols-outlined">local_shipping</span></div>
              <h3 className="step-title">Kami Jemput</h3>
              <p className="step-desc">Kurir kami akan datang menjemput pakaian kotor tepat di depan pintu Anda.</p>
            </div>
            <div className="work-step">
              <div className="step-number">3</div>
              <div className="step-icon"><span className="material-symbols-outlined">cleaning_services</span></div>
              <h3 className="step-title">Proses Cuci</h3>
              <p className="step-desc">Pakaian dicuci dengan deterjen premium dan mesin standar industri.</p>
            </div>
            <div className="work-step">
              <div className="step-number">4</div>
              <div className="step-icon"><span className="material-symbols-outlined">check_circle</span></div>
              <h3 className="step-title">Selesai & Antar</h3>
              <p className="step-desc">Pakaian bersih, rapi, dan wangi diantar kembali ke rumah Anda.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-wrapper">
          <div className="cta-content">
            <h2 className="cta-title">Tumpukan Baju Kotor Bikin Pusing?</h2>
            <p className="cta-desc">Serahkan pada ahlinya. Nikmati waktu luang Anda, biar kami yang urus cuciannya. Pesan sekarang dan dapatkan diskon 20% untuk pelanggan baru!</p>
            <div className="cta-buttons">
              <Link to="/laundrysekarang" className="btn-primary" style={{ textDecoration: 'none' }}>
              Order Sekarang
            </Link>
              <button className="btn-outline">Tanya Harga</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-wrapper">
          <div className="footer-grid">
            <div className="footer-col-brand">
              <div className="footer-brand">
                <img alt="HydroWash Logo" className="logo-img" src="/images/hydrowash.png" />
                <span className="brand-name">HydroWash</span>
              </div>
              <p className="footer-desc">Solusi laundry premium terpercaya di Indonesia. Kebersihan, kesegaran, dan kepuasan Anda adalah prioritas utama kami.</p>
            </div>
            
            {/* Links Column */}
            <div className="footer-col">
              <h4 className="footer-heading">Layanan</h4>
              <ul className="footer-links">
                <li><a href="#">Laundry Kiloan</a></li>
                <li><a href="#">Laundry Satuan</a></li>
                <li><a href="#">Cuci Karpet & Sepatu</a></li>
                <li><a href="#">Setrika Ekspres</a></li>
              </ul>
            </div>
            
            {/* Contact Column */}
            <div className="footer-col">
              <h4 className="footer-heading">Hubungi Kami</h4>
              <ul className="footer-contact">
                <li><span className="material-symbols-outlined">location_on</span> Jl. Sudirman No. 123, Jakarta</li>
                <li><span className="material-symbols-outlined">call</span> +62 857 1002 2851</li>
                <li><span className="material-symbols-outlined">mail</span> hydrowash@gmail.com</li>
              </ul>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2026 HydroWash. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Homepage;