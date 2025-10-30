import { useState } from "react";
import axios from "axios";

export default function GenreCreate() {
  const [nama_genre, setNamaGenre] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8000/api/genres", { nama_genre })
      .then(() => {
        alert("Genre berhasil ditambahkan!");
        setNamaGenre("");
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <h2>Tambah Genre</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={nama_genre}
          onChange={(e) => setNamaGenre(e.target.value)}
          placeholder="Masukkan nama genre"
          required
        />
        <button type="submit">Simpan</button>
      </form>
    </div>
  );
}
