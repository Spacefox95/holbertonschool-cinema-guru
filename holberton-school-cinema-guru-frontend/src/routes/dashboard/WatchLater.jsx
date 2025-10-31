import { useEffect, useState } from "react";
import "./dashboard.css";

export default function WatchLater() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchWatchLater = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const headers = { Authorization: `Bearer ${token}` };

        const res = await axios.get(
          "http://localhost:8000/api/titles/watchlater",
          { headers }
        );
        setMovies(res.data);
      } catch (err) {
        console.error("Error fetching watch later", err);
      }
    };
    fetchWatchLater();
  }, []);

  return (
    <div className="dashboard-page">
      <h1>Movies you plan to watch</h1>
      <ul className="movies-list">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbId} movie={movie} />
        ))}
      </ul>
    </div>
  );
}
