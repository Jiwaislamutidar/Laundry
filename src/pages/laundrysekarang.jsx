import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './laundrysekarang.css';

function LaundrySekarang() {
  const [formData, setFormData] = useState({
    nama: '',
    whatsapp: '',
    layanan: 'kiloan',
    estimasi: '',
    alamat: '',
    catatan: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const pesanWA = `Halo HydroWash, saya ingin memesan laundry:%0A%0A` +
      `Nama: ${formData.nama}%0A` +
      `WhatsApp: ${formData.whatsapp}%0A` +
      `Layanan: ${formData.layanan}%0A` +
      `Estimasi: ${formData.estimasi}%0A` +
      `Alamat: ${formData.alamat}%0A` +
      `Catatan: ${formData.catatan || '-'}`;
    
    window.open(`https://wa.me/6281234567890?text=${pesanWA}`, '_blank');
  };

  return (
    <div className="order-container">
      <nav className="order-nav">
        <div className="order-nav-wrapper">
          <Link to="/" className="btn-back">
            <span className="material-symbols-outlined">arrow_back</span>
            Kembali ke Beranda
          </Link>
          <span className="order-nav-title">Form Pemesanan</span>
        </div>
      </nav>

      <main className="order-main">
        <div className="order-card">
          <div className="order-header">
            <h2>Mulai Laundry Sekarang</h2>
            <p>Isi formulir di bawah ini, kurir kami akan segera menjemput pakaian Anda.</p>
          </div>

          <form onSubmit={handleSubmit} className="order-form">
            <div className="form-group">
              <label htmlFor="nama">Nama Lengkap</label>
              <input
                type="text"
                id="nama"
                name="nama"
                required
                value={formData.nama}
                onChange={handleChange}
                placeholder="Masukkan nama Anda"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="whatsapp">Nomor WhatsApp</label>
                <input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  required
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="Contoh: 081234567890"
                />
              </div>

              <div className="form-group">
                <label htmlFor="layanan">Pilih Layanan</label>
                <select
                  id="layanan"
                  name="layanan"
                  value={formData.layanan}
                  onChange={handleChange}
                >
                  <option value="kiloan">Laundry Kiloan</option>
                  <option value="kilat">Laundry Kilat (6 Jam)</option>
                  <option value="setrika">Setrika Saja</option>
                  <option value="lengkap">Laundry + Setrika</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="estimasi">Estimasi Jumlah / Berat (Kg atau Pcs)</label>
              <input
                type="text"
                id="estimasi"
                name="estimasi"
                required
                value={formData.estimasi}
                onChange={handleChange}
                placeholder="Contoh: 5 Kg / 10 Pcs"
              />
            </div>

            <div className="form-group">
              <label htmlFor="alamat">Alamat Penjemputan</label>
              <textarea
                id="alamat"
                name="alamat"
                required
                rows="3"
                value={formData.alamat}
                onChange={handleChange}
                placeholder="Tuliskan alamat lengkap penjemputan"
              ></textarea>
            </div>

            <div className="form-group">
              <label htmlFor="catatan">Catatan Tambahan (Opsional)</label>
              <input
                type="text"
                id="catatan"
                name="catatan"
                value={formData.catatan}
                onChange={handleChange}
                placeholder="Contoh: Pisahkan baju luntur, jangan pakai pewangi berlebih"
              />
            </div>

            <button type="submit" className="btn-submit">
              Kirim Pesanan via WhatsApp
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default LaundrySekarang;