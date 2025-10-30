import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import GenreList from "./components/GenreList";
import GenreCreate from "./components/GenreCreate";
import AuthorList from "./components/AuthorList";
import AuthorCreate from "./components/AuthorCreate";
import RegisterPage from "./components/RegisterPage";

// =============================
// Protected Route Component
// =============================
const ProtectedRoute = ({ element: Component, allowedRole }) => {
  const userRole = localStorage.getItem("role"); // "admin" atau "user"

  if (!userRole) {
    // jika belum login
    alert("Silakan login terlebih dahulu!");
    return <Navigate to="/register" replace />;
  }

  if (allowedRole && userRole !== allowedRole) {
    // jika role tidak sesuai
    alert("Akses ditolak: Anda tidak memiliki izin untuk halaman ini.");
    return <Navigate to="/" replace />;
  }

  return <Component />;
};

// =============================
// Main App
// =============================
function App() {
  const userRole = localStorage.getItem("role");

  // Simulasi login manual (sementara)
  const handleSetRole = (role) => {
    localStorage.setItem("role", role);
    window.location.reload();
  };

  const handleLogout = () => {
    localStorage.removeItem("role");
    window.location.reload();
  };

  return (
    <Router>
      <div style={{ marginBottom: "20px" }}>
        <nav style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
          <Link to="/">Home</Link>
          <Link to="/genres">Genre</Link>
          <Link to="/genres/create">Tambah Genre</Link>
          <Link to="/authors">Author</Link>
          <Link to="/authors/create">Tambah Author</Link>
          <Link to="/register">Register</Link>
        </nav>

        {/* Tombol simulasi login/logout */}
        <div style={{ marginBottom: "15px" }}>
          {!userRole ? (
            <>
              <button onClick={() => handleSetRole("user")}>Login sebagai User</button>
              <button onClick={() => handleSetRole("admin")}>Login sebagai Admin</button>
            </>
          ) : (
            <>
              <span>Role aktif: <b>{userRole}</b></span>{" "}
              <button onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      </div>

      <Routes>
        {/* Halaman umum */}
        <Route path="/" element={<h2>Selamat Datang di Aplikasi Buku 📚</h2>} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Genre (akses umum) */}
        <Route path="/genres" element={<GenreList />} />

        {/* Genre Create hanya untuk Admin */}
        <Route
          path="/genres/create"
          element={<ProtectedRoute element={GenreCreate} allowedRole="admin" />}
        />

        {/* Author List bisa diakses semua */}
        <Route path="/authors" element={<AuthorList />} />

        {/* Author Create hanya untuk Admin */}
        <Route
          path="/authors/create"
          element={<ProtectedRoute element={AuthorCreate} allowedRole="admin" />}
        />

        {/* Fallback jika route tidak ditemukan */}
        <Route path="*" element={<h2>404 - Halaman tidak ditemukan</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
