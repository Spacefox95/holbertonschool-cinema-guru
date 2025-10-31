import { useState, useEffect } from "react";
import "./dashboard.css";
import Filter from "../../components/movies/Filter";
import MovieCard from "../../components/movies/MovieCard";
import Button from "../../components/general/Button";
import axios from "axios";

export default function Favorites() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const headers = { Authorization: `Bearer${token}` };

        const res = await axios.get(
          "http://localhost:8000/api/titles/favorite",
          { headers }
        );
        setMovies(res.data);
      } catch (err) {
        console.error("Error fetchin favorites:", err);
      }
    };
    fetchFavorites();
  }, []);

  return (
    <div className="dashboard-page">
      <h1>Movies you like</h1>
      <ul className="movies-list">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbId} movie={movie} />
        ))}
      </ul>
    </div>
  );
}
