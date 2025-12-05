import { useState } from "react";
import axios from "axios";

export default function CreateResep() {
  const [formData, setFormData] = useState({
    nama_pasien: "",
    dokter: "",
    tanggal_resep: "",
    catatan: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nama_pasien || !formData.dokter || !formData.tanggal_resep || !formData.catatan) {
      setError("Semua field wajib diisi!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/resep",
        formData
      );

      console.log("Resep created:", response.data);
      alert("Resep berhasil dibuat!");

      setFormData({
        nama_pasien: "",
        dokter: "",
        tanggal_resep: "",
        catatan: "",
      });
    } catch (err) {
      console.error("Error creating resep:", err);
      setError(
        err.response?.data?.message ||
        err.message ||
        "Terjadi kesalahan saat menyimpan resep"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Tambah Resep</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nama Pasien</label>
          <input
            type="text"
            className="form-control"
            name="nama_pasien"
            value={formData.nama_pasien}
            onChange={handleChange}
            placeholder="Contoh: Andi Pratama"
            disabled={loading}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Dokter</label>
          <input
            type="text"
            className="form-control"
            name="dokter"
            value={formData.dokter}
            onChange={handleChange}
            placeholder="Contoh: dr. Rina Putri"
            disabled={loading}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Tanggal Resep</label>
          <input
            type="date"
            className="form-control"
            name="tanggal_resep"
            value={formData.tanggal_resep}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Catatan</label>
          <textarea
            className="form-control"
            name="catatan"
            value={formData.catatan}
            onChange={handleChange}
            placeholder="Contoh: Minum setelah makan"
            disabled={loading}
          />
        </div>

        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Menyimpan..." : "Simpan"}
        </button>
      </form>
    </div>
  );
}
