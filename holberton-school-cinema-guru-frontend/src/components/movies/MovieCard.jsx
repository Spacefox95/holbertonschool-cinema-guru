import { useEffect, useState } from "react";
import "./movies.css";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar, faClock } from "@fortawesome/free-solid-svg-icons";
import popcorn from "../../assets/icons/popcorn.png"; // fallback icon if no poster

export default function MovieCard({ movie }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isWatchLater, setIsWatchLater] = useState(false);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const headers = { Authorization: `Bearer ${token}` };

        const [faRes, wlRes] = await Promise.all([
          axios.get("http://localhost:8000/api/titles/favorite", { headers }),
          axios.get("http://localhost:8000/api/titles/watchlater", { headers }),
        ]);

        setIsFavorite(faRes.data.some((f) => f.imdbId === movie.imdbId));
        setIsWatchLater(wlRes.data.some((w) => w.imdbId === movie.imdbId));
      } catch (err) {
        console.error("Error fetching movie status:", err);
      }
    };
    fetchStatus();
  }, [movie.imdbId]);

  const handleClick = async (type) => {
    try {
      const token = localStorage.getItem("accessToken");
      const headers = { Authorization: `Bearer ${token}` };

      const isActive = type === "favorite" ? isFavorite : isWatchLater;
      const url = `http://localhost:8000/api/titles/${type}/${movie.imdbId}`;

      if (isActive) {
        await axios.delete(url, { headers });
      } else {
        await axios.post(url, {}, { headers });
      }

      if (type === "favorite") setIsFavorite(!isFavorite);
      else setIsWatchLater(!isWatchLater);
    } catch (e) {
      console.error(`Error updating ${type}`, e);
    }
  };

  // ✅ Normalize image URL (some entries are JSON strings)
  let imageUrl = popcorn;
  if (movie.imageurls) {
    try {
      const parsed =
        typeof movie.imageurls === "string"
          ? JSON.parse(movie.imageurls)
          : movie.imageurls;
      if (Array.isArray(parsed) && parsed.length > 0) imageUrl = parsed[0];
    } catch {
      console.warn("Invalid imageurls for:", movie.title);
    }
  }

  return (
    <li className="movie-card">
      <div
        className="movie-poster"
        style={{ backgroundImage: `url(${imageUrl})` }}
      ></div>
        <div className="poster-overlay"></div>

        <div className="movie-icons">
          <FontAwesomeIcon
            icon={faClock}
            className={`icon ${isWatchLater ? "active" : ""}`}
            onClick={() => handleClick("watchlater")}
          />
          <FontAwesomeIcon
            icon={faStar}
            className={`icon ${isFavorite ? "active" : ""}`}
            onClick={() => handleClick("favorite")}
          />
        </div>

        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>
          <p className="movie-synopsis">{movie.synopsis}</p>
          <ul className="movie-genres">
            {movie.genres?.map((g) => (
              <li key={g} className="movie-genre">
                {g}
              </li>
            ))}
          </ul>
        </div>
      
    </li>
  );
}
