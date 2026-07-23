import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './laundrysekarang.css';

function LaundrySekarang() {
  const [formData, setFormData] = useState({
    nama: '',
    whatsapp: '',
    layanan: 'kiloan',
    estimasiBerat: 1,
    alamat: '',
    catatan: '',
    metodePembayaran: 'cash'
  });

  const hargaLayanan = {
    kiloan: 5000,
    kilat: 7000,
    setrika: 5000,
    lengkap: 10000
  };

  const namaLayanan = {
    kiloan: 'Laundry Kiloan',
    kilat: 'Laundry Kilat (6 Jam)',
    setrika: 'Setrika Saja',
    lengkap: 'Laundry + Setrika'
  };

  const hargaPerKg = hargaLayanan[formData.layanan] || 5000;
  const estimasiHarga = formData.estimasiBerat * hargaPerKg;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleWeightChange = (amount) => {
    setFormData((prev) => ({
      ...prev,
      estimasiBerat: Math.max(1, prev.estimasiBerat + amount)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Sesuaikan payload dengan nama kolom dan tipe ENUM di database image_c6ef3f.png
    const payload = {
      nama: formData.nama,
      whatsapp: formData.whatsapp,
      layanan: formData.layanan, // Kirim raw value: 'kiloan', 'kilat', dll
      berat_kg: formData.estimasiBerat,
      alamat: formData.alamat,
      catatan: formData.catatan || null,
      metode_pembayaran: formData.metodePembayaran, // Kirim 'cash' atau 'qris'
      total_harga: estimasiHarga
    };

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        alert('Pesanan berhasil dibuat! Kurir kami akan segera menjemput.');
        setFormData({
          nama: '',
          whatsapp: '',
          layanan: 'kiloan',
          estimasiBerat: 1,
          alamat: '',
          catatan: '',
          metodePembayaran: 'cash'
        });
      } else {
        alert('Gagal membuat pesanan: ' + (data.message || 'Cek kembali data Anda'));
      }
    } catch (err) {
      alert('Gagal terhubung ke server backend. Pastikan server aktif.');
    }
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
                  <option value="kiloan">Laundry Kiloan (Rp 5.000/Kg)</option>
                  <option value="kilat">Laundry Kilat 6 Jam (Rp 7.000/Kg)</option>
                  <option value="setrika">Setrika Saja (Rp 5.000/Kg)</option>
                  <option value="lengkap">Laundry + Setrika (Rp 10.000/Kg)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Estimasi Berat Cucian (Kg)</label>
              <div className="weight-control">
                <button 
                  type="button" 
                  className="btn-weight" 
                  onClick={() => handleWeightChange(-1)}
                >
                  <span className="material-symbols-outlined">remove</span>
                </button>
                <div className="weight-display">
                  <span>{formData.estimasiBerat}</span> Kg
                </div>
                <button 
                  type="button" 
                  className="btn-weight" 
                  onClick={() => handleWeightChange(1)}
                >
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>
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
                placeholder="Contoh: Pisahkan baju luntur"
              />
            </div>

            <div className="form-group">
              <label>Metode Pembayaran</label>
              <div className="payment-options">
                <label className={`payment-radio ${formData.metodePembayaran === 'cash' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="metodePembayaran"
                    value="cash"
                    checked={formData.metodePembayaran === 'cash'}
                    onChange={handleChange}
                  />
                  Bayar Tunai (Cash)
                </label>
                <label className={`payment-radio ${formData.metodePembayaran === 'qris' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="metodePembayaran"
                    value="qris"
                    checked={formData.metodePembayaran === 'qris'}
                    onChange={handleChange}
                  />
                  QRIS
                </label>
              </div>

              {formData.metodePembayaran === 'qris' && (
                <div className="qris-container">
                  <p className="qris-hint">Silakan scan QR Code di bawah ini:</p>
                  <img src="/images/qr.png" alt="QRIS Payment" className="qris-image" />
                </div>
              )}
            </div>

            <div className="price-summary">
              <span className="price-label">Estimasi Harga ({formData.estimasiBerat} Kg x Rp {hargaPerKg.toLocaleString('id-ID')}):</span>
              <span className="price-total">Rp {estimasiHarga.toLocaleString('id-ID')}</span>
            </div>

            <button type="submit" className="btn-submit">
              Kirim Pesanan Sekarang
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}

export default LaundrySekarang;