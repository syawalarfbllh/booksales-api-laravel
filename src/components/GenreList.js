import { useEffect, useState } from "react";
import axios from "axios";

export default function GenreList() {
  const [genres, setGenres] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/api/genres")
      .then(res => setGenres(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h2>Daftar Genre</h2>
      <ul>
        {genres.map((g) => (
          <li key={g.id}>{g.nama_genre}</li>
        ))}
      </ul>
    </div>
  );
}
