import { useEffect, useState } from "react";
import axios from "axios";

export default function AuthorList() {
  const [authors, setAuthors] = useState([]);
  const [editAuthor, setEditAuthor] = useState(null);
  const [nama_author, setNamaAuthor] = useState("");

  const fetchAuthors = () => {
    axios.get("http://localhost:8000/api/authors")
      .then(res => setAuthors(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const handleEdit = (author) => {
    setEditAuthor(author);
    setNamaAuthor(author.nama_author);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:8000/api/authors/${editAuthor.id}`, { nama_author })
      .then(() => {
        alert("Author berhasil diupdate!");
        setEditAuthor(null);
        setNamaAuthor("");
        fetchAuthors();
      })
      .catch(err => console.error(err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus author ini?")) {
      axios.delete(`http://localhost:8000/api/authors/${id}`)
        .then(() => {
          alert("Author berhasil dihapus!");
          fetchAuthors();
        })
        .catch(err => console.error(err));
    }
  };

  return (
    <div className="container">
      <h2>Daftar Author</h2>
      <ul>
        {authors.map((a) => (
          <li key={a.id}>
            {a.nama_author}
            <button onClick={() => handleEdit(a)}>Edit</button>
            <button onClick={() => handleDelete(a.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {editAuthor && (
        <form onSubmit={handleUpdate}>
          <h3>Edit Author</h3>
          <input
            type="text"
            value={nama_author}
            onChange={(e) => setNamaAuthor(e.target.value)}
            required
          />
          <button type="submit">Simpan Perubahan</button>
          <button type="button" onClick={() => setEditAuthor(null)}>Batal</button>
        </form>
      )}
    </div>
  );
}
