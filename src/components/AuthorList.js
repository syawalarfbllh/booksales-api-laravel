import { useEffect, useState } from "react";
import axios from "axios";

export default function AuthorList() {
  const [authors, setAuthors] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/authors")
      .then(res => setAuthors(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>Daftar Author</h2>
      <ul>
        {authors.map((a) => (
          <li key={a.id}>{a.nama_author}</li>
        ))}
      </ul>
    </div>
  );
}
