import { useState, useEffect, useMemo } from "react";
import "./dashboard.css";
import Filter from "../../components/movies/Filter";
import MovieCard from "../../components/movies/MovieCard";
import Button from "../../components/general/Button";
import axios from "axios";

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [minYear, setMinYear] = useState(1970);
  const [maxYear, setMaxYear] = useState(2022);
  const [genres, setGenres] = useState([]);
  const [sort, setSort] = useState("");
  const [title, setTitle] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  
  const loadMovies = async (pageNum = 1) => {
    try {
      setLoading(true);
      const token = localStorage.getItem("accessToken");
      const headers = { Authorization: `Bearer ${token}` };

      const params = {
        minYear,
        maxYear,
        genres: genres.join(","),
        title,
        sort,
        page: pageNum,
      };

      const res = await axios.get(
        "http://localhost:8000/api/titles/advancedsearch",
        { params, headers }
      );

      const batch = res.data?.titles || [];

      if (pageNum === 1) setMovies(batch);
      else setMovies((prev) => [...prev, ...batch]);
    } catch (err) {
      console.error("Error loading movies:", err);
      if (pageNum === 1) setMovies([]); // keep UI stable
    } finally {
      setLoading(false);
    }
  };

  // When filters change, reset to page 1
  useEffect(() => {
    setPage(1);
    loadMovies(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minYear, maxYear, genres, sort, title]);

  const safeMovies = useMemo(() => (Array.isArray(movies) ? movies : []), [movies]);

  return (
    <div className="dashboard-page">
      <Filter
        minYear={minYear}
        setMinYear={setMinYear}
        maxYear={maxYear}
        setMaxYear={setMaxYear}
        sort={sort}
        setSort={setSort}
        genres={genres}
        setGenres={setGenres}
        title={title}
        setTitle={setTitle}
      />

      <ul className="movies-list">
        {safeMovies.map((movie) => (
          <MovieCard key={movie.imdbId || movie.id} movie={movie} />
        ))}
        {!loading && safeMovies.length === 0 && (
          <li style={{ color: "#aaa" }}>No movies found.</li>
        )}
      </ul>

      <Button
        label={loading ? "Loading..." : "Load more..."}
        className="load-more-btn"
        disabled={loading}
        onClick={() => {
          const nextPage = page + 1;
          setPage(nextPage);
          loadMovies(nextPage);
        }}
      />
    </div>
  );
}
