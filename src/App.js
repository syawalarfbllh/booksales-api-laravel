import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import GenreList from "./components/GenreList";
import GenreCreate from "./components/GenreCreate";
import AuthorList from "./components/AuthorList";
import AuthorCreate from "./components/AuthorCreate";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/genres">Genre</Link> | 
        <Link to="/genres/create">Tambah Genre</Link> | 
        <Link to="/authors">Author</Link> | 
        <Link to="/authors/create">Tambah Author</Link>
      </nav>

      <Routes>
        <Route path="/genres" element={<GenreList />} />
        <Route path="/genres/create" element={<GenreCreate />} />
        <Route path="/authors" element={<AuthorList />} />
        <Route path="/authors/create" element={<AuthorCreate />} />
      </Routes>
    </Router>
  );
}

export default App;
