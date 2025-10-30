import { useState } from "react";
import axios from "axios";

export default function AuthorCreate() {
  const [nama_author, setNamaAuthor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8000/api/authors", { nama_author })
      .then(() => {
        alert("Author berhasil ditambahkan!");
        setNamaAuthor("");
      })
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <h2>Tambah Author</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={nama_author}
          onChange={(e) => setNamaAuthor(e.target.value)}
          placeholder="Masukkan nama author"
          required
        />
        <button type="submit">Simpan</button>
      </form>
    </div>
  );
}
