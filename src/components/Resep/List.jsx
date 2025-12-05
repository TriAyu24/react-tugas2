// Import hooks dari React untuk state management dan side effects
import { useState, useEffect } from "react";
// Import axios untuk HTTP request
import axios from "axios";
// Import NavLink untuk navigasi antar route
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";

export default function ResepList() {
  // State untuk data resep
  const [resep, setResep] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load data saat komponen pertama kali muncul
  useEffect(() => {
    const fetchResep = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          // LOCAL API
          "http://localhost:3000/api/resep"
        );

        setResep(response.data);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching resep:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchResep();
  }, []);

  // Loading & Error
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  // Hapus resep
  const handleDelete = (id, namaPasien) => {
    Swal.fire({
      title: `Yakin mau hapus resep pasien "${namaPasien}"?`,
      text: "Aksi ini tidak bisa dibatalkan!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, hapus!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:3000/api/resep/${id}`)
          .then((response) => {
            // Update state
            setResep(resep.filter((r) => r._id !== id));

            Swal.fire({
              title: "Deleted!",
              text: response.data.message,
              icon: "success",
            });
          });
      }
    });
  };

  return (
    <div>
      <h1>Daftar Resep</h1>

      <NavLink to="/resep/create" className="btn btn-primary mb-3">
        Tambah Resep
      </NavLink>

      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>Nama Pasien</th>
            <th>Dokter</th>
            <th>Tanggal Resep</th>
            <th>Catatan</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {resep.map((item) => (
            <tr key={item._id}>
              <td>{item.nama_pasien}</td>
              <td>{item.dokter}</td>
              <td>{item.tanggal_resep}</td>
              <td>{item.catatan}</td>

              <td>
                <NavLink
                  to={`/resep/edit/${item._id}`}
                  className="btn btn-warning me-2"
                >
                  Ubah
                </NavLink>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(item._id, item.nama_pasien)}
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
