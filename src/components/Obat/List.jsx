// Import hooks dari React untuk state management dan side effects
import { useState, useEffect } from "react";
// Import axios untuk melakukan HTTP request ke API
import axios from "axios";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";

export default function ObatList() {
  // State untuk menyimpan data obat
  const [obat, setObat] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data dari API saat komponen pertama kali dimuat
  useEffect(() => {
    const fetchObat = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "http://localhost:3000/api/obat"
        );
        setObat(response.data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching obat:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchObat();
  }, []);

  // Loading
  if (loading) return <div>Loading...</div>;
  // Error
  if (error) return <div>Error: {error}</div>;

  // Hapus obat
  const handleDelete = (id, nama_obat) => {
    Swal.fire({
      title: `Yakin mau menghapus obat "${nama_obat}"?`,
      text: "Data akan hilang permanen!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, hapus!"
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:3000/api/obat/${id}`)
          .then(() => {
            setObat(obat.filter((item) => item._id !== id));
            Swal.fire({
              title: "Berhasil!",
              text: "Obat telah dihapus.",
              icon: "success"
            });
          });
      }
    });
  };

  return (
    <div>
      <h1>Daftar Obat</h1>

      <NavLink to="/obat/create" className="btn btn-primary mb-3">
        Tambah Obat
      </NavLink>

      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Nama Obat</th>
            <th>Jenis Obat</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {obat.map((item) => (
            <tr key={item._id}>
              <td>{item.nama_obat}</td>
              <td>{item.jenis_obat}</td>

              <td>
                <NavLink
                  to={`/obat/edit/${item._id}`}
                  className="btn btn-warning me-2"
                >
                  Edit
                </NavLink>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(item._id, item.nama_obat)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
