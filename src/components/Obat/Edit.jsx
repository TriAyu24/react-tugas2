import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditObat() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    nama_obat: "",
    jenis_obat: "",
  });

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  useEffect(() => {
    const fetchObat = async () => {
      try {
        setIsLoadingData(true);
        const response = await axios.get(
          `http://localhost:3000/api/obat/${id}`
        );

        setFormData({
          nama_obat: response.data.nama_obat,
          jenis_obat: response.data.jenis_obat,
        });
      } catch (err) {
        setError("Gagal mengambil data obat");
      } finally {
        setIsLoadingData(false);
      }
    };

    fetchObat();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nama_obat || !formData.jenis_obat) {
      setError("Semua field wajib diisi!");
      return;
    }

    setLoading(true);
    try {
      await axios.patch(
        `http://localhost:3000/api/obat/${id}`,
        {
          nama_obat: formData.nama_obat,
          jenis_obat: formData.jenis_obat,
        }
      );
      navigate("/obat");
    } catch (err) {
      setError("Gagal update obat");
    } finally {
      setLoading(false);
    }
  };

  if (isLoadingData) return <div className="mt-5">Loading...</div>;

  return (
    <div className="container mt-5">
      <h2>Edit Obat</h2>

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
