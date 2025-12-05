import { useState } from "react";
import axios from "axios";

export default function CreateObat() {
  const [formData, setFormData] = useState({
    nama_obat: "",
    jenis_obat: "",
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

    if (!formData.nama_obat || !formData.jenis_obat) {
      setError("Semua field wajib diisi!");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        "http://localhost:3000/api/obat",
        formData
      );

      console.log("Obat created:", response.data);
      alert("Obat berhasil ditambahkan!");

      setFormData({
        nama_obat: "",
        jenis_obat: "",
      });
    } catch (err) {
      console.error("Error creating obat:", err);
      setError(
        err.response?.data?.message ||
          err.message ||
          "Terjadi kesalahan saat menyimpan obat"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Tambah Obat</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nama Obat</label>
          <input
            type="text"
            className="form-control"
            name="nama_obat"
            value={formData.nama_obat}
            onChange={handleChange}
            placeholder="Contoh: Paracetamol"
            disabled={loading}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Jenis Obat</label>
          <input
            type="text"
            className="form-control"
            name="jenis_obat"
            value={formData.jenis_obat}
            onChange={handleChange}
            placeholder="Contoh: Tablet"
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
