// import React & Suspense
import React, { Suspense } from "react";

// import Router
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Navigate,
} from "react-router-dom";

// Import komponen
// RESEP
const ResepList = React.lazy(() => import("./components/Resep/List"));
const ResepCreate = React.lazy(() => import("./components/Resep/Create"));
const ResepEdit = React.lazy(() => import("./components/Resep/Edit"));

// OBAT
const ObatList = React.lazy(() => import("./components/Obat/List"));
const ObatCreate = React.lazy(() => import("./components/Obat/Create"));
const ObatEdit = React.lazy(() => import("./components/Obat/Edit"));

function App() {
  return (
    <Router>
      {/* ========== NAVBAR ========== */}
      <nav className="navbar navbar-expand-lg bg-body-tertiary mb-4">
        <div className="container-fluid">
          <NavLink className="navbar-brand" to="/">
            Klinik App
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" to="/resep">
                  Resep
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/obat">
                  Obat
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* ========== CONTENT ========== */}
      <Suspense fallback={<div className="text-center mt-5">Loading...</div>}>
        <Routes>
          {/* ROOT */}
          <Route path="/" element={<Navigate to="/resep" replace />} />

          {/* RESEP */}
          <Route path="/resep" element={<ResepList />} />
          <Route path="/resep/create" element={<ResepCreate />} />
          <Route path="/resep/edit/:id" element={<ResepEdit />} />

          {/* OBAT */}
          <Route path="/obat" element={<ObatList />} />
          <Route path="/obat/create" element={<ObatCreate />} />
          <Route path="/obat/edit/:id" element={<ObatEdit />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
