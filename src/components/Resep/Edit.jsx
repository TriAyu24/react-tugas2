import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditResep() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    nama_pasien: "",
    dokter: "",
    tanggal_resep: "",
    catatan: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  useEffect(() => {
    const fetchResep = async () => {
      try {
        setIsLoadingData(true);
        const response = await axios.get(
          `http://localhost:3000/api/resep/${id}`
        );

        setFormData({
          nama_pasien: response.data.nama_pasien,
          dokter: response.data.dokter,
          tanggal_resep: response.data.tanggal_resep,
          catatan: response.data.catatan,
        });
      } catch (err) {
        setError("Gagal mengambil data resep");
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchResep();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nama_pasien || !formData.dokter || !formData.tanggal_resep) {
      setError("Semua data wajib diisi!");
      return;
    }

    setLoading(true);
    try {
      await axios.patch(`http://localhost:3000/api/resep/${id}`, formData);
      navigate("/resep");
    } catch (err) {
      setError("Gagal update resep");
    } finally {
      setLoading(false);
    }
  };

  if (isLoadingData) return <div className="mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2>Edit Resep</h2>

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
            rows="3"
            value={formData.catatan}
            onChange={handleChange}
            disabled={loading}
          />
        </div>

        <button className="btn btn-primary" disabled={loading}>
          {loading ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
}
