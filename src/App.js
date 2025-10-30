import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import GenreList from "./components/GenreList";
import GenreCreate from "./components/GenreCreate";
import AuthorList from "./components/AuthorList";
import AuthorCreate from "./components/AuthorCreate";
import RegisterPage from "./components/RegisterPage"; // ✅ Import

function App() {
  return (
    <Router>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/genres">Genre</Link> |{" "}
        <Link to="/genres/create">Tambah Genre</Link> |{" "}
        <Link to="/authors">Author</Link> |{" "}
        <Link to="/authors/create">Tambah Author</Link> |{" "}
        <Link to="/register">Register</Link> {/* ✅ Tambah link */}
      </nav>

      <Routes>
        <Route path="/genres" element={<GenreList />} />
        <Route path="/genres/create" element={<GenreCreate />} />
        <Route path="/authors" element={<AuthorList />} />
        <Route path="/authors/create" element={<AuthorCreate />} />
        <Route path="/register" element={<RegisterPage />} /> {/* ✅ Route */}
      </Routes>
    </Router>
  );
}

export default App;
