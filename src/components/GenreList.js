import { useEffect, useState } from "react";
import axios from "axios";

export default function GenreList() {
  const [genres, setGenres] = useState([]);
  const [editGenre, setEditGenre] = useState(null);
  const [nama_genre, setNamaGenre] = useState("");

  const fetchGenres = () => {
    axios.get("http://localhost:8000/api/genres")
      .then(res => setGenres(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchGenres();
  }, []);

  const handleEdit = (genre) => {
    setEditGenre(genre);
    setNamaGenre(genre.nama_genre);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:8000/api/genres/${editGenre.id}`, { nama_genre })
      .then(() => {
        alert("Genre berhasil diupdate!");
        setEditGenre(null);
        setNamaGenre("");
        fetchGenres();
      })
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus genre ini?")) {
      axios.delete(`http://localhost:8000/api/genres/${id}`)
        .then(() => {
          alert("Genre berhasil dihapus!");
          fetchGenres();
        })
        .catch(err => console.error(err));
    }
  };

  return (
    <div className="container">
      <h2>Daftar Genre</h2>
      <ul>
        {genres.map((g) => (
          <li key={g.id}>
            {g.nama_genre}
            <button onClick={() => handleEdit(g)}>Edit</button>
            <button onClick={() => handleDelete(g.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {editGenre && (
        <form onSubmit={handleUpdate}>
          <h3>Edit Genre</h3>
          <input
            type="text"
            value={nama_genre}
            onChange={(e) => setNamaGenre(e.target.value)}
            required
          />
          <button type="submit">Simpan Perubahan</button>
          <button type="button" onClick={() => setEditGenre(null)}>Batal</button>
        </form>
      )}
    </div>
  );
}
